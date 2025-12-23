export default class Patient {
  constructor(name, age, symptoms, location) {
    this.name = name;
    this.age = age;
    this.symptoms = symptoms;
    this.location = location;
    this.createdAt = new Date();
  }
}
