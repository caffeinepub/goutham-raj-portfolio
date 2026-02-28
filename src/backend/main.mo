import Array "mo:core/Array";
import Time "mo:core/Time";
import List "mo:core/List";

actor {
  type ContactSubmission = {
    name : Text;
    email : Text;
    enquiryType : Text;
    message : Text;
    timestamp : Int;
  };

  let submissions = List.empty<ContactSubmission>();

  public shared ({ caller }) func submitContactForm(name : Text, email : Text, enquiryType : Text, message : Text) : async () {
    let submission : ContactSubmission = {
      name;
      email;
      enquiryType;
      message;
      timestamp = Time.now();
    };
    submissions.add(submission);
  };

  public query ({ caller }) func getAllSubmissions() : async [ContactSubmission] {
    submissions.toArray();
  };

  public query ({ caller }) func getSubmissionCount() : async Nat {
    submissions.size();
  };
};
