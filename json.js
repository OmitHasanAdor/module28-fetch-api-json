// obj 
const obj = {
    name: 'json',
    age: 20,
    job: 'developer'
}

console.log(obj,typeof obj);
const objJson =JSON.stringify(obj)
console.log(objJson,typeof objJson);

const parseJson =JSON.parse(objJson)
console.log(parseJson,typeof parseJson);