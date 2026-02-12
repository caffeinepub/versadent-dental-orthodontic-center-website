import Map "mo:core/Map";
import Text "mo:core/Text";
import Array "mo:core/Array";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // Initialize the user system state
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  public type UserProfile = {
    name : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Appointment booking functionality
  let appointmentRequests = List.empty<AppointmentRequest>();

  public type AppointmentRequest = {
    name : Text;
    phone : Text;
    email : Text;
    treatmentRequired : Text;
    preferredDate : Text;
    message : Text;
    submittedBy : ?Principal;
  };

  // Public endpoint - accessible to everyone including anonymous users
  public shared ({ caller }) func createAppointmentRequest(
    name : Text,
    phone : Text,
    email : Text,
    treatmentRequired : Text,
    preferredDate : Text,
    message : Text
  ) : async () {
    // No authorization check - this is a public appointment booking form
    // Anonymous users (guests) should be able to book appointments
    let request : AppointmentRequest = {
      name = name;
      phone = phone;
      email = email;
      treatmentRequired = treatmentRequired;
      preferredDate = preferredDate;
      message = message;
      submittedBy = if (caller.isAnonymous()) { null } else { ?caller };
    };
    appointmentRequests.add(request);
  };

  // Admin-only endpoint to view all appointment requests
  public query ({ caller }) func listAppointmentRequests() : async [AppointmentRequest] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view all appointments");
    };
    appointmentRequests.toArray();
  };
}
