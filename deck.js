var DECK = [
 {
  "id": "n01",
  "text": "The grain stores will not last the winter.",
  "left": {
   "t": "Open the granaries",
   "fx": {
    "people": 40,
    "food": -40
   }
  },
  "right": {
   "t": "Ration by rank",
   "fx": {
    "food": 20,
    "people": -40,
    "faith": -20
   }
  }
 },
 {
  "id": "n02",
  "text": "A widow asks the temple to forgive her dead husband's debt.",
  "left": {
   "t": "Forgive it",
   "fx": {
    "faith": 20,
    "people": 20
   },
   "coins": -200
  },
  "right": {
   "t": "Collect it",
   "fx": {
    "faith": -20,
    "people": -20
   },
   "coins": 200
  }
 },
 {
  "id": "n03",
  "text": "Pilgrims arrive during the year the walls are cracked.",
  "left": {
   "t": "House them in the temple",
   "fx": {
    "faith": 40,
    "people": 20,
    "food": -20
   }
  },
  "right": {
   "t": "Turn them back at the gate",
   "fx": {
    "faith": -20,
    "people": -20
   },
   "coins": 100
  }
 },
 {
  "id": "n04",
  "text": "Bandits hold the road the grain comes along.",
  "left": {
   "t": "Send soldiers",
   "fx": {
    "food": 40,
    "people": -20
   },
   "coins": -200
  },
  "right": {
   "t": "Pay the bandits' toll",
   "fx": {
    "food": 20,
    "faith": -20
   },
   "coins": -100
  }
 },
 {
  "id": "n05",
  "text": "A merchant offers a cut of his sales to place his statue in the temple.",
  "left": {
   "t": "Take the offer",
   "fx": {
    "faith": -20
   },
   "coins": 200
  },
  "right": {
   "t": "Refuse him",
   "fx": {
    "faith": 20
   },
   "coins": -200
  }
 },
 {
  "id": "n06",
  "text": "The river is rising and the lower district is flooding.",
  "left": {
   "t": "Divert the water to the fields",
   "fx": {
    "food": 40,
    "people": -20
   },
   "coins": -100
  },
  "right": {
   "t": "Build the city's dike",
   "fx": {
    "people": 40,
    "food": -20
   }
  }
 },
 {
  "id": "n07",
  "text": "A child is born with a mark the people call an omen.",
  "left": {
   "t": "Declare it a blessing",
   "fx": {
    "faith": 20,
    "people": 20
   }
  },
  "right": {
   "t": "Keep the child behind temple walls",
   "fx": {
    "faith": -20,
    "people": 20
   },
   "coins": 100
  }
 },
 {
  "id": "n08",
  "text": "A festival is due and the treasury is thin.",
  "left": {
   "t": "Hold it anyway",
   "fx": {
    "faith": 40
   },
   "coins": -200
  },
  "right": {
   "t": "Cancel the year",
   "fx": {
    "faith": -40,
    "food": 20
   },
   "coins": 100
  }
 },
 {
  "id": "n09",
  "text": "A plague has reached the docks.",
  "left": {
   "t": "Pay 200 coins to quarantine the docks and feed the dockworkers",
   "fx": {
    "faith": 20,
    "food": -20
   },
   "coins": -200
  },
  "right": {
   "t": "Keep the trade open",
   "fx": {
    "people": -40
   },
   "coins": 200
  }
 },
 {
  "id": "n10",
  "text": "Cracks appear in the temple's own foundation.",
  "left": {
   "t": "Spend on the repairs",
   "fx": {
    "faith": 20
   },
   "coins": -200
  },
  "right": {
   "t": "Let it stand",
   "fx": {
    "faith": -20
   },
   "coins": 100
  }
 },
 {
  "id": "n11",
  "text": "An old woman says the god speaks through her.",
  "left": {
   "t": "Let her speak",
   "fx": {
    "faith": 40,
    "people": 20
   },
   "coins": -100
  },
  "right": {
   "t": "Silence her",
   "fx": {
    "faith": -20,
    "people": -20
   },
   "coins": 100
  }
 },
 {
  "id": "n12",
  "text": "A neighbouring city sends a gift and a request for soldiers.",
  "left": {
   "t": "Accept",
   "fx": {
    "people": -20,
    "faith": -20
   },
   "coins": 200
  },
  "right": {
   "t": "Refuse",
   "fx": {
    "faith": 20
   },
   "coins": -100
  }
 },
 {
  "id": "n13",
  "text": "The harvest is good and the people expect a feast.",
  "left": {
   "t": "Feast them",
   "fx": {
    "food": -40,
    "people": 40,
    "faith": 20
   }
  },
  "right": {
   "t": "Store it",
   "fx": {
    "food": 40,
    "people": -20
   }
  }
 },
 {
  "id": "n14",
  "text": "A priest of the old rites is preaching in the square.",
  "left": {
   "t": "Debate him in public",
   "fx": {
    "faith": 40,
    "people": -20
   },
   "coins": -100
  },
  "right": {
   "t": "Have him removed",
   "fx": {
    "faith": -20,
    "people": 20
   },
   "coins": 100
  }
 },
 {
  "id": "n15",
  "text": "Orphans sleep in the temple portico.",
  "left": {
   "t": "Take them in",
   "fx": {
    "people": 40,
    "food": -20
   },
   "coins": -100
  },
  "right": {
   "t": "Drive them out",
   "fx": {
    "people": -40,
    "food": 20
   }
  }
 },
 {
  "id": "n16",
  "text": "A soldier asks the temple to bless a war he thinks is wrong.",
  "left": {
   "t": "Bless the war",
   "fx": {
    "faith": -20
   },
   "coins": 200
  },
  "right": {
   "t": "Refuse the blessing",
   "fx": {
    "faith": 20,
    "people": -20
   },
   "coins": -200
  }
 },
 {
  "id": "n17",
  "text": "A well has gone salt in the north quarter.",
  "left": {
   "t": "Dig a new one",
   "fx": {
    "people": 40
   },
   "coins": -200
  },
  "right": {
   "t": "Ration the water",
   "fx": {
    "people": -20,
    "food": 20
   },
   "coins": 100
  }
 },
 {
  "id": "n18",
  "text": "A rich family offers to fund a new roof if their name is carved above the door.",
  "left": {
   "t": "Take the money",
   "fx": {
    "faith": -20
   },
   "coins": 200
  },
  "right": {
   "t": "Refuse the name",
   "fx": {
    "faith": 20,
    "people": 20
   },
   "coins": -200
  }
 },
 {
  "id": "n19",
  "text": "The tithe collector is taking more than the temple allows.",
  "left": {
   "t": "Shame him publicly",
   "fx": {
    "people": 40,
    "faith": 20
   },
   "coins": -100
  },
  "right": {
   "t": "Let it pass",
   "fx": {
    "people": -40
   },
   "coins": 200
  }
 },
 {
  "id": "n20",
  "text": "A popular general is buried and the whole city comes.",
  "left": {
   "t": "Preside over the funeral",
   "fx": {
    "faith": 40,
    "food": -20
   }
  },
  "right": {
   "t": "Stay inside the temple",
   "fx": {
    "faith": -20,
    "people": -20
   },
   "coins": 100
  }
 },
 {
  "id": "n21",
  "text": "A fire takes half the market.",
  "left": {
   "t": "Rebuild from the temple's purse",
   "fx": {
    "people": 40
   },
   "coins": -200
  },
  "right": {
   "t": "Let the merchants rebuild",
   "fx": {
    "people": -20
   },
   "coins": 100
  }
 },
 {
  "id": "n22",
  "text": "A hostage from a rival city is held in the temple cells.",
  "left": {
   "t": "Set him free",
   "fx": {
    "faith": 20,
    "people": 20
   },
   "coins": -200
  },
  "right": {
   "t": "Sell him back",
   "fx": {
    "faith": -20
   },
   "coins": 200
  }
 },
 {
  "id": "n23",
  "text": "An eclipse darkens the sky for a full minute.",
  "left": {
   "t": "Call it the god's warning",
   "fx": {
    "faith": 20,
    "people": -20
   }
  },
  "right": {
   "t": "Say it is only the moon",
   "fx": {
    "people": 20,
    "faith": -20
   }
  }
 },
 {
  "id": "n24",
  "text": "The games are due and the stadium needs a purse.",
  "left": {
   "t": "Fund them",
   "fx": {
    "people": 40
   },
   "coins": -200
  },
  "right": {
   "t": "Skip the year",
   "fx": {
    "people": -20,
    "faith": -20
   },
   "coins": 100
  }
 },
 {
  "id": "n25",
  "text": "A runaway slave begs at the temple door.",
  "left": {
   "t": "Shelter him",
   "fx": {
    "people": 20,
    "faith": 20
   },
   "coins": -100
  },
  "right": {
   "t": "Return him",
   "fx": {
    "people": -20
   },
   "coins": 200
  }
 },
 {
  "id": "n26",
  "text": "A drought kills half the herd.",
  "left": {
   "t": "Slaughter the rest to feed the city",
   "fx": {
    "food": 40,
    "people": 20
   },
   "coins": -200
  },
  "right": {
   "t": "Keep the herd",
   "fx": {
    "food": -40
   },
   "coins": 100
  }
 },
 {
  "id": "n27",
  "text": "A young mason asks to marry the temple's ward.",
  "left": {
   "t": "Bless the marriage",
   "fx": {
    "people": 40,
    "faith": -20
   }
  },
  "right": {
   "t": "Forbid it",
   "fx": {
    "faith": 20,
    "people": -20
   }
  }
 },
 {
  "id": "n28",
  "text": "A ship limps in with a cargo of sick men.",
  "left": {
   "t": "Pay 200 coins to burn the cargo and save the crew",
   "fx": {
    "people": 20,
    "faith": 20,
    "food": -20
   },
   "coins": -200
  },
  "right": {
   "t": "Sell it cheap",
   "fx": {
    "people": -40
   },
   "coins": 200
  }
 },
 {
  "id": "n29",
  "text": "The census will show fewer hands than last year.",
  "left": {
   "t": "Hide the numbers",
   "fx": {
    "faith": 20,
    "people": 20
   },
   "coins": -100
  },
  "right": {
   "t": "Report them",
   "fx": {
    "faith": -20,
    "people": -20
   },
   "coins": 100
  }
 },
 {
  "id": "n30",
  "text": "A relic has gone missing from the temple.",
  "left": {
   "t": "Blame the rival temple",
   "fx": {
    "people": 40,
    "faith": 20
   },
   "coins": -100
  },
  "right": {
   "t": "Say it walked away",
   "fx": {
    "faith": 20,
    "people": -20
   },
   "coins": 100
  }
 },
 {
  "id": "n31",
  "season": "spring",
  "text": "Spring. The fields are ready and the people want a planting they can trust.",
  "left": {
   "t": "Seed the common fields",
   "fx": {
    "food": 20,
    "people": 10
   }
  },
  "right": {
   "t": "Seed only the temple's land",
   "fx": {
    "food": 10,
    "faith": 10,
    "people": -10
   }
  }
 },
 {
  "id": "n32",
  "season": "summer",
  "text": "Summer. The heat takes more water than the wells can give.",
  "left": {
   "t": "Dig a new well",
   "fx": {
    "people": -10,
    "food": 20
   },
   "coins": -200
  },
  "right": {
   "t": "Ration the water",
   "fx": {
    "people": -20,
    "faith": 10
   }
  }
 },
 {
  "id": "n33",
  "season": "autumn",
  "text": "Autumn. The harvest is in, and the temple asks for its share first.",
  "left": {
   "t": "Give the temple the first cut",
   "fx": {
    "food": -20,
    "faith": 20
   },
   "coins": 100
  },
  "right": {
   "t": "Feed the city first",
   "fx": {
    "food": 20,
    "faith": -20
   }
  }
 },
 {
  "id": "n34",
  "season": "winter",
  "text": "Winter. The people are asking for food.",
  "left": {
   "t": "Say no",
   "fx": {
    "people": -20
   },
   "mul": {
    "food": 0.5
   }
  },
  "right": {
   "t": "Say yes, buy grain",
   "fx": {
    "food": 50
   },
   "coins": -100
  }
 }
];
if (typeof window !== "undefined") window.DECK = DECK;
if (typeof module !== "undefined") module.exports = DECK;
