/* ==========================================================================
   Sample Data (assets/js/data/sample-data.js)
   Phase 1 Frontend Demonstration Only — illustrative Arba Minch University
   user profile, reports, statistics, and notifications.
   ========================================================================== */

window.AMUSampleData = {
  currentUser: {
    name: "Dawit Tadesse",
    initials: "DT",
    accountType: "Student (Sample)",
    department: "Software Engineering",
    campusId: "NSR/2418/15",
    campus: "Main Campus",
    email: "dawit.tadesse@amu.edu.et"
  },

  userStats: {
    lostReports: 2,
    foundReports: 1,
    activeClaims: 1,
    returnedItems: 2
  },

  userRecentReports: [
    {
      id: "LF-204",
      itemName: "Casio fx-991EX Scientific Calculator",
      category: "Electronics",
      location: "Main Campus — Lecture Hall B2",
      reportType: "Lost",
      date: "2026-12-12",
      status: "PENDING",
      publicSummary: "Black scientific calculator with slide-on cover left after afternoon lecture."
    },
    {
      id: "LF-198",
      itemName: "Blue Spiral Engineering Notebook",
      category: "Books",
      location: "Main Campus — Central Library",
      reportType: "Found",
      date: "2026-12-10",
      status: "APPROVED",
      publicSummary: "A4 blue spiral notebook handed in at the Central Library desk."
    },
    {
      id: "LF-183",
      itemName: "AMU Student ID Card",
      category: "Identification Cards",
      location: "Chamo Campus — Walkway",
      reportType: "Lost",
      date: "2026-12-03",
      status: "RETURNED",
      publicSummary: "University student ID card recovered near Chamo Campus main gate."
    },
    {
      id: "LF-171",
      itemName: "Black SanDisk 32GB Flash Drive",
      category: "Electronics",
      location: "Main Campus — Computer Lab 3",
      reportType: "Lost",
      date: "2026-11-26",
      status: "CLOSED",
      publicSummary: "Compact USB flash drive marked closed after owner confirmation."
    },
    {
      id: "LF-164",
      itemName: "Unlabeled Grey Umbrella",
      category: "Other Belongings",
      location: "Abaya Campus — Cafeteria",
      reportType: "Found",
      date: "2026-11-20",
      status: "REJECTED",
      publicSummary: "Duplicate test submission rejected during sample moderation."
    }
  ],

  userClaims: [
    {
      id: "CLM-409",
      itemId: "F-301",
      itemName: "Casio fx-991EX Scientific Calculator",
      location: "Main Campus — Lecture Hall B2",
      claimDate: "2026-12-14",
      claimStatus: "PENDING",
      adminReviewStatus: "Awaiting Admin Verification",
      proofSummary: "Described minor scratch near solar panel and initials inside slide cover.",
      adminNotes: "Queued for Main Campus Lost & Found desk verification."
    },
    {
      id: "CLM-402",
      itemId: "F-303",
      itemName: "Dark Green Campus Backpack",
      location: "Abaya Campus — Engineering Block C",
      claimDate: "2026-12-11",
      claimStatus: "APPROVED",
      adminReviewStatus: "Verified — Ready for Pickup",
      proofSummary: "Confirmed notebook title and drawing tools inside front zippered pocket.",
      adminNotes: "Please bring your AMU Student ID to Abaya Campus Student Affairs Office."
    },
    {
      id: "CLM-395",
      itemId: "F-304",
      itemName: "Dark Brown Leather Wallet",
      location: "Chamo Campus — Student Cafeteria",
      claimDate: "2026-12-08",
      claimStatus: "REJECTED",
      adminReviewStatus: "Verification Not Matched",
      proofSummary: "Provided general color description without matching inner pocket details.",
      adminNotes: "Claim rejected because submitted details did not match the item record."
    },
    {
      id: "CLM-381",
      itemId: "F-290",
      itemName: "AMU Student Identification Card",
      location: "Main Campus — Central Library",
      claimDate: "2026-12-01",
      claimStatus: "RETURNED",
      adminReviewStatus: "Verified & Handed Over",
      proofSummary: "Matched full student ID card details in person at Central Library desk.",
      adminNotes: "Item collected and signed off on 2026-12-02."
    },
    {
      id: "CLM-372",
      itemId: "F-275",
      itemName: "Silver Keyring with Dorm Key",
      location: "Kulfo Campus — Dormitory Block 5",
      claimDate: "2026-11-24",
      claimStatus: "CLOSED",
      adminReviewStatus: "Case Archived",
      proofSummary: "Resolved directly with proctor office; claim record closed.",
      adminNotes: "Archived after administrative closure."
    }
  ],

  userNotifications: [
    {
      id: "N-01",
      title: "Potential Match Found (Sample)",
      description: "A scientific calculator reported at Main Campus Security Desk matches your report #LF-204.",
      time: "2 hours ago",
      unread: true
    },
    {
      id: "N-02",
      title: "Claim Verification In Review (Sample)",
      description: "Administrator review is underway for the ownership claim on item #LF-198.",
      time: "Yesterday",
      unread: true
    },
    {
      id: "N-03",
      title: "Item Marked as Returned (Sample)",
      description: "Report #LF-183 (AMU Student ID Card) was closed after pickup confirmation.",
      time: "Dec 4, 2026",
      unread: false
    }
  ],

  /* Public-safe sample found items (no finder contact info or private secrets) */
  foundItems: [
    {
      id: "F-301",
      name: "Casio fx-991EX Scientific Calculator",
      category: "electronics",
      categoryLabel: "Electronics",
      campus: "Main Campus",
      location: "Main Campus — Lecture Hall B2",
      dateFound: "2026-12-13",
      image: "assets/images/items/electronics.svg",
      imageAlt: "Illustration of a scientific calculator and laptop representing electronics found on campus",
      publicDescription: "Black scientific calculator with protective slide-on cover left on a desk after an afternoon engineering lecture. Handed in at the Main Campus Security Desk.",
      handoverOffice: "Main Campus Lost & Found Office (Admin Block, Room 102)"
    },
    {
      id: "F-302",
      name: "AMU Student Identification Card",
      category: "id-cards",
      categoryLabel: "Identification Cards",
      campus: "Main Campus",
      location: "Main Campus — Central Library Entrance",
      dateFound: "2026-12-14",
      image: "assets/images/items/id-card.svg",
      imageAlt: "Illustration of a university student identification card",
      publicDescription: "Arba Minch University student ID card in a clear plastic sleeve discovered near the main library turnstiles. Personal ID details are withheld for verification.",
      handoverOffice: "Main Campus Central Library Front Desk"
    },
    {
      id: "F-303",
      name: "Dark Green Campus Backpack",
      category: "bags",
      categoryLabel: "Bags",
      campus: "Abaya Campus",
      location: "Abaya Campus — Engineering Block C",
      dateFound: "2026-12-11",
      image: "assets/images/items/bag.svg",
      imageAlt: "Illustration of a dark green campus backpack",
      publicDescription: "Medium-sized canvas backpack with two front zippered compartments left outside Lab 204. Contents are logged privately for owner verification.",
      handoverOffice: "Abaya Campus Student Affairs Office"
    },
    {
      id: "F-304",
      name: "Dark Brown Leather Wallet",
      category: "wallets",
      categoryLabel: "Wallets",
      campus: "Chamo Campus",
      location: "Chamo Campus — Student Cafeteria",
      dateFound: "2026-12-10",
      image: "assets/images/items/wallet.svg",
      imageAlt: "Illustration of a folded leather wallet",
      publicDescription: "Bi-fold leather wallet found near the cafeteria seating area after lunch hours. Private card and inside item details are reserved for claim review.",
      handoverOffice: "Chamo Campus Security Office"
    },
    {
      id: "F-305",
      name: "Structural Analysis Textbook & Notes",
      category: "books",
      categoryLabel: "Books",
      campus: "Abaya Campus",
      location: "Abaya Campus — Library Reading Room",
      dateFound: "2026-12-09",
      image: "assets/images/items/book.svg",
      imageAlt: "Illustration of an academic textbook and notebook",
      publicDescription: "Hardcover civil engineering textbook paired with a spiral notebook left on a study table. Owner can confirm handwritten name or bookmark note.",
      handoverOffice: "Abaya Campus Library Desk"
    },
    {
      id: "F-306",
      name: "Dormitory Key Set with Green Tag",
      category: "other",
      categoryLabel: "Other Belongings",
      campus: "Kulfo Campus",
      location: "Kulfo Campus — Dormitory Block 5 Walkway",
      dateFound: "2026-12-12",
      image: "assets/images/items/keys.svg",
      imageAlt: "Illustration of a set of keys with a green tag",
      publicDescription: "Two brass keys attached to a silver keyring with a small green plastic tag found along the main dormitory pathway.",
      handoverOffice: "Kulfo Campus Proctor Office"
    },
    {
      id: "F-307",
      name: "Silver Laptop Power Adapter",
      category: "electronics",
      categoryLabel: "Electronics",
      campus: "Nech Sar Campus",
      location: "Nech Sar Campus — Health Sciences Auditorium",
      dateFound: "2026-12-08",
      image: "assets/images/items/electronics.svg",
      imageAlt: "Illustration of electronic equipment found on campus",
      publicDescription: "65W USB-C laptop charger and cable left plugged into an outlet row near the back of the auditorium.",
      handoverOffice: "Nech Sar Campus Dean's Reception"
    },
    {
      id: "F-308",
      name: "Staff Library & Gate Access Card",
      category: "id-cards",
      categoryLabel: "Identification Cards",
      campus: "Sawla Campus",
      location: "Sawla Campus — Administration Courtyard",
      dateFound: "2026-12-07",
      image: "assets/images/items/id-card.svg",
      imageAlt: "Illustration of a university staff access card",
      publicDescription: "University staff identification badge with a dark green lanyard discovered near the administration courtyard steps.",
      handoverOffice: "Sawla Campus Administration Desk"
    }
  ],

  /* Administrator Sample Datasets (Phase 1 Prototype Only) */
  adminStats: {
    totalUsers: 486,
    totalLostReports: 74,
    totalFoundReports: 62,
    pendingReports: 9,
    pendingClaims: 6,
    returnedItems: 43
  },

  adminActivities: [
    {
      id: "ACT-101",
      title: "New Ownership Claim Submitted (Sample)",
      description: "Dawit Tadesse submitted claim CLM-409 for Casio fx-991EX Scientific Calculator (F-301).",
      time: "45 minutes ago",
      unread: true
    },
    {
      id: "ACT-102",
      title: "Found Item Pending Approval (Sample)",
      description: "Report RPT-512 (Black HP Laptop Sleeve at Abaya Campus) awaits moderation review.",
      time: "3 hours ago",
      unread: true
    },
    {
      id: "ACT-103",
      title: "Claim Verified & Handed Over (Sample)",
      description: "Claim CLM-381 for AMU Student Identification Card marked RETURNED at Central Library.",
      time: "Yesterday",
      unread: false
    },
    {
      id: "ACT-104",
      title: "User Status Reviewed (Sample)",
      description: "Account USR-109 flagged for duplicate test submissions and marked SUSPENDED in sample directory.",
      time: "Dec 11, 2026",
      unread: false
    }
  ],

  adminReports: [
    {
      id: "RPT-512",
      itemName: "Black HP Laptop Sleeve",
      category: "Bags",
      reportType: "Found",
      reporterName: "Selamawit Bekele",
      reporterRole: "Student",
      location: "Abaya Campus — Engineering Lab 2",
      date: "2026-12-15",
      status: "PENDING",
      publicSummary: "Padded black 15-inch laptop sleeve found near workstation 14.",
      privateNote: "Zipper pull has a small green thread loop; wireless mouse inside front pocket."
    },
    {
      id: "RPT-509",
      itemName: "Casio fx-991EX Scientific Calculator",
      category: "Electronics",
      reportType: "Lost",
      reporterName: "Dawit Tadesse",
      reporterRole: "Student",
      location: "Main Campus — Lecture Hall B2",
      date: "2026-12-12",
      status: "PENDING",
      publicSummary: "Black scientific calculator with slide cover misplaced after afternoon class.",
      privateNote: "Initials 'D.T.' scratched lightly inside the protective cover."
    },
    {
      id: "RPT-504",
      itemName: "AMU Student Identification Card",
      category: "Identification Cards",
      reportType: "Found",
      reporterName: "Mekdes Alemu",
      reporterRole: "Staff",
      location: "Main Campus — Central Library Entrance",
      date: "2026-12-14",
      status: "APPROVED",
      publicSummary: "Student ID card inside transparent sleeve turned in at library front desk.",
      privateNote: "Card ID number stored privately for in-person verification."
    },
    {
      id: "RPT-497",
      itemName: "Structural Analysis Textbook & Notes",
      category: "Books",
      reportType: "Found",
      reporterName: "Yohannes Girma",
      reporterRole: "Student",
      location: "Abaya Campus — Library Reading Room",
      date: "2026-12-09",
      status: "APPROVED",
      publicSummary: "Hardcover civil engineering textbook paired with spiral notebook.",
      privateNote: "Owner's first name written on inside back cover."
    },
    {
      id: "RPT-488",
      itemName: "AMU Student ID Card",
      category: "Identification Cards",
      reportType: "Lost",
      reporterName: "Dawit Tadesse",
      reporterRole: "Student",
      location: "Chamo Campus — Walkway",
      date: "2026-12-03",
      status: "RETURNED",
      publicSummary: "Reunited with owner at Chamo Campus administration office.",
      privateNote: "Verified with student registrar record before handover."
    },
    {
      id: "RPT-481",
      itemName: "Unlabeled Grey Umbrella",
      category: "Other Belongings",
      reportType: "Found",
      reporterName: "Hanna Tesfaye",
      reporterRole: "Student",
      location: "Abaya Campus — Cafeteria",
      date: "2026-11-20",
      status: "REJECTED",
      publicSummary: "Incomplete duplicate submission rejected during moderation.",
      privateNote: "Duplicate of earlier verified entry RPT-479."
    }
  ],

  adminClaims: [
    {
      id: "CLM-409",
      claimantName: "Dawit Tadesse",
      claimantId: "NSR/2418/15",
      claimantEmail: "dawit.tadesse@amu.edu.et",
      relatedItemId: "F-301",
      relatedItemName: "Casio fx-991EX Scientific Calculator",
      relatedItemLocation: "Main Campus — Lecture Hall B2",
      evidenceSummary: "Described minor scratch near solar panel and initials 'D.T.' inside slide cover.",
      claimDate: "2026-12-14",
      status: "PENDING"
    },
    {
      id: "CLM-406",
      claimantName: "Bereket Solomon",
      claimantId: "NSR/1892/16",
      claimantEmail: "bereket.solomon@amu.edu.et",
      relatedItemId: "F-305",
      relatedItemName: "Structural Analysis Textbook & Notes",
      relatedItemLocation: "Abaya Campus — Library Reading Room",
      evidenceSummary: "Identified handwritten chapter annotations on page 114 and green sticky tab.",
      claimDate: "2026-12-13",
      status: "PENDING"
    },
    {
      id: "CLM-402",
      claimantName: "Tigist Hailu",
      claimantId: "NSR/3104/15",
      claimantEmail: "tigist.hailu@amu.edu.et",
      relatedItemId: "F-303",
      relatedItemName: "Dark Green Campus Backpack",
      relatedItemLocation: "Abaya Campus — Engineering Block C",
      evidenceSummary: "Confirmed exact drawing scale ruler and red notebook inside front zipper pocket.",
      claimDate: "2026-12-11",
      status: "APPROVED"
    },
    {
      id: "CLM-395",
      claimantName: "Samuel Desta",
      claimantId: "NSR/0945/17",
      claimantEmail: "samuel.desta@amu.edu.et",
      relatedItemId: "F-304",
      relatedItemName: "Dark Brown Leather Wallet",
      relatedItemLocation: "Chamo Campus — Student Cafeteria",
      evidenceSummary: "Stated wallet color only; could not confirm inside bank card issuer or photo slot.",
      claimDate: "2026-12-08",
      status: "REJECTED"
    },
    {
      id: "CLM-381",
      claimantName: "Dawit Tadesse",
      claimantId: "NSR/2418/15",
      claimantEmail: "dawit.tadesse@amu.edu.et",
      relatedItemId: "F-290",
      relatedItemName: "AMU Student Identification Card",
      relatedItemLocation: "Main Campus — Central Library",
      evidenceSummary: "Verified student ID number and department at Main Campus Central Library desk.",
      claimDate: "2026-12-01",
      status: "RETURNED"
    }
  ],

  adminUsers: [
    {
      id: "USR-101",
      name: "Dawit Tadesse",
      email: "dawit.tadesse@amu.edu.et",
      role: "Student",
      campusId: "NSR/2418/15",
      campus: "Main Campus",
      status: "ACTIVE"
    },
    {
      id: "USR-102",
      name: "Mekdes Alemu",
      email: "mekdes.alemu@amu.edu.et",
      role: "Staff",
      campusId: "STF/0412/11",
      campus: "Main Campus",
      status: "ACTIVE"
    },
    {
      id: "USR-103",
      name: "Selamawit Bekele",
      email: "selamawit.bekele@amu.edu.et",
      role: "Student",
      campusId: "NSR/1640/16",
      campus: "Abaya Campus",
      status: "ACTIVE"
    },
    {
      id: "USR-104",
      name: "Dr. Tsegaye Worku",
      email: "tsegaye.worku@amu.edu.et",
      role: "Admin",
      campusId: "ADM/0019/09",
      campus: "Main Campus",
      status: "ACTIVE"
    },
    {
      id: "USR-105",
      name: "Samuel Desta",
      email: "samuel.desta@amu.edu.et",
      role: "Student",
      campusId: "NSR/0945/17",
      campus: "Chamo Campus",
      status: "SUSPENDED"
    },
    {
      id: "USR-106",
      name: "Rahel Mulugeta",
      email: "rahel.mulugeta@amu.edu.et",
      role: "Staff",
      campusId: "STF/0785/13",
      campus: "Nech Sar Campus",
      status: "ACTIVE"
    }
  ]
};
