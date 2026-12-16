/*
  ================================================================
  THIS IS THE ONLY FILE YOU NEED TO EDIT TO ADD OR CHANGE STUDENTS
  ================================================================

  How to add a student (after their parent has approved the page):
    1. Copy one of the { ... } blocks below and paste it into the list.
    2. Fill in the details. Use FIRST NAME ONLY.
    3. "id" is used in the student's page link, e.g. student.html?s=maya
       Use lowercase letters only, no spaces (add a number if two kids
       share a name: "maya2").
    4. "donateUrl" is the student's own donation link on the trip site.
    5. "stop" is the trip stop the student is most excited about. Its
       photo goes on their card. Pick one of:
         "statue"    Statue of Liberty
         "brooklyn"  Brooklyn Bridge
         "airspace"  Air and Space Museum
         "lincoln"   Lincoln Memorial
         "capitol"   U.S. Capitol
         "hershey"   Hersheypark
         "liberty"   Independence Hall
         "central"   Central Park
       "photo" is optional and wins over the stop: put the picture in the
       photos folder and write "photos/maya.jpg", or leave it as "".
    6. Any bio answer left as "" is simply not shown.
    7. Set "approved: true" only once the parent has okayed the page.
       Students with approved: false are hidden from the site.

  Kenzlie and Paisley are set up as the first two examples. Their answers
  in parentheses are placeholders until they write their own.
*/

window.SITE = {
  tripName: "East Coast Trip",
  tripYear: "Summer 2027",
  groupName: "Happy Valley & Rock Creek Middle School students",
  contactText: "Questions? Ask any of the trip parents at the event.",
  // Shown at the top while the site still has sample students in it.
  // Set to false once the real students are added.
  showPreviewBanner: true
};

// The questions each bio can answer. Change the wording here and it
// updates on every student page.
window.BIO_QUESTIONS = {
  passion:  "What are you passionate about?",
  whyTrip:  "Why does this trip matter to you?",
  excited:  "What are you most excited to see or learn on the East Coast?",
  goal:     "What's a goal you're working toward?",
  thanks:   "What would you like to say to someone who donates?"
};

window.STUDENTS = [
  {
    id: "kenzlie",
    firstName: "Kenzlie",
    approved: true,
    stop: "statue",
    photo: "",
    tagline: "(Kenzlie's one-line intro goes here)",
    donateUrl: "https://etsi.groupcollect.com/v2/fundraiser/VxXr5zPmB9RvrbeK7brA9q",
    bio: {
      passion:  "(Kenzlie's answer goes here)",
      whyTrip:  "(Kenzlie's answer goes here)",
      excited:  "(Kenzlie's answer goes here)",
      goal:     "(Kenzlie's answer goes here)",
      thanks:   "(Kenzlie's answer goes here)"
    }
  },
  {
    id: "paisley",
    firstName: "Paisley",
    approved: true,
    stop: "brooklyn",
    photo: "",
    tagline: "(Paisley's one-line intro goes here)",
    donateUrl: "",   // paste Paisley's donation link from the trip site here
    bio: {
      passion:  "(Paisley's answer goes here)",
      whyTrip:  "(Paisley's answer goes here)",
      excited:  "(Paisley's answer goes here)",
      goal:     "(Paisley's answer goes here)",
      thanks:   "(Paisley's answer goes here)"
    }
  }
];
