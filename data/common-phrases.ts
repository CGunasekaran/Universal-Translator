export interface Phrase {
  id: string;
  category: string;
  english: string;
  pronunciation?: string;
}

export const phraseCategories = [
  "Greetings",
  "Common Phrases",
  "Questions",
  "Directions",
  "Food & Dining",
  "Shopping",
  "Emergency",
  "Numbers",
  "Time",
  "Transportation",
];

export const commonPhrases: Phrase[] = [
  // Greetings
  { id: "g1", category: "Greetings", english: "Hello" },
  { id: "g2", category: "Greetings", english: "Good morning" },
  { id: "g3", category: "Greetings", english: "Good afternoon" },
  { id: "g4", category: "Greetings", english: "Good evening" },
  { id: "g5", category: "Greetings", english: "Good night" },
  { id: "g6", category: "Greetings", english: "Goodbye" },
  { id: "g7", category: "Greetings", english: "See you later" },
  { id: "g8", category: "Greetings", english: "Nice to meet you" },
  { id: "g9", category: "Greetings", english: "How are you?" },
  { id: "g10", category: "Greetings", english: "I'm fine, thank you" },

  // Common Phrases
  { id: "c1", category: "Common Phrases", english: "Please" },
  { id: "c2", category: "Common Phrases", english: "Thank you" },
  { id: "c3", category: "Common Phrases", english: "You're welcome" },
  { id: "c4", category: "Common Phrases", english: "Excuse me" },
  { id: "c5", category: "Common Phrases", english: "I'm sorry" },
  { id: "c6", category: "Common Phrases", english: "Yes" },
  { id: "c7", category: "Common Phrases", english: "No" },
  { id: "c8", category: "Common Phrases", english: "Maybe" },
  { id: "c9", category: "Common Phrases", english: "I don't understand" },
  { id: "c10", category: "Common Phrases", english: "Do you speak English?" },
  { id: "c11", category: "Common Phrases", english: "Can you help me?" },
  { id: "c12", category: "Common Phrases", english: "I don't know" },

  // Questions
  { id: "q1", category: "Questions", english: "What?" },
  { id: "q2", category: "Questions", english: "When?" },
  { id: "q3", category: "Questions", english: "Where?" },
  { id: "q4", category: "Questions", english: "Why?" },
  { id: "q5", category: "Questions", english: "Who?" },
  { id: "q6", category: "Questions", english: "How?" },
  { id: "q7", category: "Questions", english: "How much?" },
  { id: "q8", category: "Questions", english: "What time is it?" },
  { id: "q9", category: "Questions", english: "Where is...?" },
  { id: "q10", category: "Questions", english: "Can I have...?" },

  // Directions
  { id: "d1", category: "Directions", english: "Left" },
  { id: "d2", category: "Directions", english: "Right" },
  { id: "d3", category: "Directions", english: "Straight ahead" },
  { id: "d4", category: "Directions", english: "Turn left" },
  { id: "d5", category: "Directions", english: "Turn right" },
  { id: "d6", category: "Directions", english: "Stop" },
  { id: "d7", category: "Directions", english: "Go" },
  { id: "d8", category: "Directions", english: "Near" },
  { id: "d9", category: "Directions", english: "Far" },
  { id: "d10", category: "Directions", english: "Here" },
  { id: "d11", category: "Directions", english: "There" },

  // Food & Dining
  { id: "f1", category: "Food & Dining", english: "Restaurant" },
  { id: "f2", category: "Food & Dining", english: "Menu" },
  { id: "f3", category: "Food & Dining", english: "Water" },
  { id: "f4", category: "Food & Dining", english: "Coffee" },
  { id: "f5", category: "Food & Dining", english: "Tea" },
  { id: "f6", category: "Food & Dining", english: "Food" },
  { id: "f7", category: "Food & Dining", english: "Breakfast" },
  { id: "f8", category: "Food & Dining", english: "Lunch" },
  { id: "f9", category: "Food & Dining", english: "Dinner" },
  { id: "f10", category: "Food & Dining", english: "Bill/Check" },
  { id: "f11", category: "Food & Dining", english: "Delicious" },
  { id: "f12", category: "Food & Dining", english: "I'm hungry" },
  { id: "f13", category: "Food & Dining", english: "I'm thirsty" },

  // Shopping
  { id: "s1", category: "Shopping", english: "How much does this cost?" },
  { id: "s2", category: "Shopping", english: "Too expensive" },
  { id: "s3", category: "Shopping", english: "Can I try it on?" },
  { id: "s4", category: "Shopping", english: "I'll take it" },
  { id: "s5", category: "Shopping", english: "Do you accept credit cards?" },
  { id: "s6", category: "Shopping", english: "Receipt" },
  { id: "s7", category: "Shopping", english: "Size" },
  { id: "s8", category: "Shopping", english: "Color" },
  { id: "s9", category: "Shopping", english: "Cheaper" },
  { id: "s10", category: "Shopping", english: "Discount" },

  // Emergency
  { id: "e1", category: "Emergency", english: "Help!" },
  { id: "e2", category: "Emergency", english: "Emergency" },
  { id: "e3", category: "Emergency", english: "Call the police" },
  { id: "e4", category: "Emergency", english: "Call an ambulance" },
  { id: "e5", category: "Emergency", english: "I need a doctor" },
  { id: "e6", category: "Emergency", english: "Hospital" },
  { id: "e7", category: "Emergency", english: "Pharmacy" },
  { id: "e8", category: "Emergency", english: "I'm lost" },
  { id: "e9", category: "Emergency", english: "I'm sick" },
  { id: "e10", category: "Emergency", english: "Fire" },

  // Numbers
  { id: "n1", category: "Numbers", english: "One" },
  { id: "n2", category: "Numbers", english: "Two" },
  { id: "n3", category: "Numbers", english: "Three" },
  { id: "n4", category: "Numbers", english: "Four" },
  { id: "n5", category: "Numbers", english: "Five" },
  { id: "n6", category: "Numbers", english: "Six" },
  { id: "n7", category: "Numbers", english: "Seven" },
  { id: "n8", category: "Numbers", english: "Eight" },
  { id: "n9", category: "Numbers", english: "Nine" },
  { id: "n10", category: "Numbers", english: "Ten" },

  // Time
  { id: "t1", category: "Time", english: "Today" },
  { id: "t2", category: "Time", english: "Tomorrow" },
  { id: "t3", category: "Time", english: "Yesterday" },
  { id: "t4", category: "Time", english: "Now" },
  { id: "t5", category: "Time", english: "Later" },
  { id: "t6", category: "Time", english: "Morning" },
  { id: "t7", category: "Time", english: "Afternoon" },
  { id: "t8", category: "Time", english: "Evening" },
  { id: "t9", category: "Time", english: "Night" },
  { id: "t10", category: "Time", english: "Week" },

  // Transportation
  { id: "tr1", category: "Transportation", english: "Airport" },
  { id: "tr2", category: "Transportation", english: "Train station" },
  { id: "tr3", category: "Transportation", english: "Bus stop" },
  { id: "tr4", category: "Transportation", english: "Taxi" },
  { id: "tr5", category: "Transportation", english: "Ticket" },
  { id: "tr6", category: "Transportation", english: "How do I get to...?" },
  { id: "tr7", category: "Transportation", english: "Car" },
  { id: "tr8", category: "Transportation", english: "Bicycle" },
  { id: "tr9", category: "Transportation", english: "Hotel" },
  { id: "tr10", category: "Transportation", english: "Entrance" },
  { id: "tr11", category: "Transportation", english: "Exit" },
];
