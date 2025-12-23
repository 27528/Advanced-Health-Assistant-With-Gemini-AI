export default class HospitalService {
  static findNearest(location) {
    const hospitals = [
      { name: "City General Hospital", city: "Kigali" },
      { name: "Hope Medical Center", city: "Kigali" }
    ];
    return hospitals.filter(h => h.city.toLowerCase() === location.toLowerCase());
  }
}
