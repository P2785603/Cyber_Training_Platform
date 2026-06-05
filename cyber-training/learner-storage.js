(function(){
const learnersKey = "cyberTrainingLearners";
const activeLearnerKey = "activeLearnerEmail";
const trainingKeyPattern = /^(hr|finance|IT|operations)_/;

function getLearners(){
try{
return JSON.parse(localStorage.getItem(learnersKey) || "[]");
}
catch(error){
return [];
}
}

function saveLearners(learners){
localStorage.setItem(learnersKey, JSON.stringify(learners));
}

function getTrainingProgress(){
let progress = {};

for(let index = 0; index < localStorage.length; index++){
let key = localStorage.key(index);
if(trainingKeyPattern.test(key)){
progress[key] = localStorage.getItem(key);
}
}

return progress;
}

function clearTrainingProgress(){
let keysToRemove = [];

for(let index = 0; index < localStorage.length; index++){
let key = localStorage.key(index);
if(trainingKeyPattern.test(key)){
keysToRemove.push(key);
}
}

keysToRemove.forEach(key => localStorage.removeItem(key));
}

function saveActiveLearnerProgress(){
let activeEmail = localStorage.getItem(activeLearnerKey);
if(!activeEmail){return;}

let learners = getLearners();
let learner = learners.find(item => item.email === activeEmail);
if(!learner){return;}

learner.progress = getTrainingProgress();
learner.selectedRole = localStorage.getItem("selectedRole") || "";
learner.lastActive = new Date().toISOString();
saveLearners(learners);
}

function loadLearnerProgress(email){
saveActiveLearnerProgress();

let learners = getLearners();
let learner = learners.find(item => item.email === email);
if(!learner){return false;}

clearTrainingProgress();

Object.keys(learner.progress || {}).forEach(key => {
localStorage.setItem(key, learner.progress[key]);
});

localStorage.setItem(activeLearnerKey, learner.email);
localStorage.setItem("fullname", learner.fullname);
localStorage.setItem("email", learner.email);
localStorage.setItem("password", learner.password);

if(learner.selectedRole){
localStorage.setItem("selectedRole", learner.selectedRole);
}
else{
localStorage.removeItem("selectedRole");
}

return true;
}

function registerLearner(fullname, email, password){
let learners = getLearners();
let existingLearner = learners.find(item => item.email === email);

if(existingLearner){
return {ok:false, message:"An account with this email already exists."};
}

learners.push({
fullname:fullname,
email:email,
password:password,
progress:{},
selectedRole:"",
createdAt:new Date().toISOString(),
lastActive:""
});

saveLearners(learners);
return {ok:true};
}

function loginLearner(email, password){
let learners = getLearners();
let learner = learners.find(item => item.email === email && item.password === password);

if(!learner){
return false;
}

return loadLearnerProgress(learner.email);
}

function logoutLearner(){
saveActiveLearnerProgress();
clearTrainingProgress();
localStorage.removeItem(activeLearnerKey);
localStorage.removeItem("fullname");
localStorage.removeItem("email");
localStorage.removeItem("password");
localStorage.removeItem("selectedRole");
}

function deleteLearner(email){
let learners = getLearners();
let updatedLearners = learners.filter(item => item.email !== email);

if(updatedLearners.length === learners.length){
return false;
}

saveLearners(updatedLearners);

if(localStorage.getItem(activeLearnerKey) === email){
clearTrainingProgress();
localStorage.removeItem(activeLearnerKey);
localStorage.removeItem("fullname");
localStorage.removeItem("email");
localStorage.removeItem("password");
localStorage.removeItem("selectedRole");
}

return true;
}

function migrateLegacyLearner(){
let email = localStorage.getItem("email");
let password = localStorage.getItem("password");
if(!email || !password){return;}

let learners = getLearners();
if(learners.some(item => item.email === email)){return;}

learners.push({
fullname:localStorage.getItem("fullname") || "Learner",
email:email,
password:password,
progress:getTrainingProgress(),
selectedRole:localStorage.getItem("selectedRole") || "",
createdAt:new Date().toISOString(),
lastActive:new Date().toISOString()
});

saveLearners(learners);
localStorage.setItem(activeLearnerKey, email);
}

migrateLegacyLearner();
window.addEventListener("pagehide", saveActiveLearnerProgress);

window.learnerStorage = {
getLearners:getLearners,
registerLearner:registerLearner,
loginLearner:loginLearner,
loadLearnerProgress:loadLearnerProgress,
saveActiveLearnerProgress:saveActiveLearnerProgress,
logoutLearner:logoutLearner,
deleteLearner:deleteLearner
};
})();
