export default class DoctorService {
  static notifyDoctor(patient, hospital) {
    return {
      message: "Patient data sent to doctor successfully",
      doctor: "Dr. John Smith",
      hospital
    };
  }
}
