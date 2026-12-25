const SAMPLE_CASE = {
  "id": "TR-001",
  "title": "The Missing File",
  "opened": "2026-12-23",
  "status": "Open",
  "description": "An important research file has disappeared from the school technology lab. Records suggest someone accessed the lab and transferred a file.",
  "locations": [
    "Technology Lab"
  ],
  "notes": "",
  "people": [
    {
      "id": "P-01",
      "name": "Alex Morgan",
      "role": "Lab Assistant",
      "statement": "My access card is usually in my bag.",
      "noEntryAfter": ""
    },
    {
      "id": "P-02",
      "name": "Jordan Lee",
      "role": "Research Student",
      "statement": "Nobody entered the lab after 8 PM.",
      "noEntryAfter": "2026-12-23T20:00"
    },
    {
      "id": "P-03",
      "name": "Sam Rivera",
      "role": "Technology Coordinator",
      "statement": "I emailed to ask where the research file was.",
      "noEntryAfter": ""
    }
  ],
  "evidence": [
    {
      "id": "E-01",
      "name": "Security Camera Log",
      "category": "Digital Record",
      "description": "Someone entered the lab during the evening.",
      "date": "2026-12-23",
      "source": "Camera system",
      "reliability": "High",
      "person": "",
      "status": "Unverified",
      "notes": ""
    },
    {
      "id": "E-02",
      "name": "Access Card Record",
      "category": "Digital Record",
      "description": "Alex's card was used at 8:12 PM.",
      "date": "2026-12-23",
      "source": "Door system",
      "reliability": "High",
      "person": "Alex Morgan",
      "status": "Unverified",
      "notes": ""
    },
    {
      "id": "E-03",
      "name": "Witness Statement",
      "category": "Testimony",
      "description": "Jordan says nobody entered after 8 PM.",
      "date": "2026-12-23",
      "source": "Interview",
      "reliability": "Low",
      "person": "Jordan Lee",
      "status": "Unverified",
      "notes": ""
    },
    {
      "id": "E-04",
      "name": "Computer Activity Log",
      "category": "Digital Record",
      "description": "A file transfer occurred at 8:24 PM.",
      "date": "2026-12-23",
      "source": "Lab computer",
      "reliability": "High",
      "person": "",
      "status": "Unverified",
      "notes": ""
    },
    {
      "id": "E-05",
      "name": "Email Record",
      "category": "Document",
      "description": "Sam asked about the file earlier that day.",
      "date": "2026-12-23",
      "source": "School email",
      "reliability": "Medium",
      "person": "Sam Rivera",
      "status": "Unverified",
      "notes": ""
    },
    {
      "id": "E-06",
      "name": "Desk Photograph",
      "category": "Photograph",
      "description": "The research desk was left open.",
      "date": "2026-12-23",
      "source": "Staff photo",
      "reliability": "Medium",
      "person": "",
      "status": "Unverified",
      "notes": ""
    }
  ],
  "events": [
    {
      "id": "T-01",
      "time": "2026-12-23T17:00",
      "title": "Research file last seen",
      "place": "Technology Lab",
      "people": "",
      "key": ""
    },
    {
      "id": "T-02",
      "time": "2026-12-23T18:30",
      "title": "Email sent",
      "place": "Technology Lab",
      "people": "Sam Rivera",
      "key": ""
    },
    {
      "id": "T-03",
      "time": "2026-12-23T20:12",
      "title": "Access card used",
      "place": "Technology Lab",
      "people": "Alex Morgan",
      "key": "Yes"
    },
    {
      "id": "T-04",
      "time": "2026-12-23T20:24",
      "title": "Computer activity recorded",
      "place": "Technology Lab",
      "people": "",
      "key": "Yes"
    },
    {
      "id": "T-05",
      "time": "2026-12-23T20:40",
      "title": "Witness interview",
      "place": "Technology Lab",
      "people": "Jordan Lee",
      "key": ""
    },
    {
      "id": "T-06",
      "time": "2026-12-23T21:00",
      "title": "File reported missing",
      "place": "Technology Lab",
      "people": "",
      "key": ""
    }
  ],
  "links": [
    {
      "from": "E-02",
      "to": "P-01",
      "type": "Associated with",
      "label": "Card is registered to Alex"
    }
  ],
  "questions": [
    "Who was holding Alex's card at 8:12 PM?",
    "Who made the 8:24 PM transfer?"
  ],
  "reports": [],
  "activity": [],
  "pos": {}
};