const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Problem = require('./models/Problem');

dotenv.config();

const problems = [
  {
    title: "Reverse the array",
    topic: "Array",
    difficulty: "Easy",
    leetCodeLink: "https://leetcode.com/problems/reverse-string/",
    youtubeLink: "https://www.youtube.com/watch?v=example",
    articleLink: "https://www.geeksforgeeks.org/write-a-program-to-reverse-an-array-or-string/"
  },
  {
    title: "Find the maximum and minimum element in an array",
    topic: "Array",
    difficulty: "Easy",
    leetCodeLink: "https://practice.geeksforgeeks.org/problems/find-minimum-and-maximum-element-in-an-array4428/1",
    youtubeLink: "https://www.youtube.com/watch?v=example",
    articleLink: "https://www.geeksforgeeks.org/maximum-and-minimum-in-an-array/"
  },
  {
    title: "Kth max and min element of an array",
    topic: "Array",
    difficulty: "Medium",
    leetCodeLink: "https://leetcode.com/problems/kth-largest-element-in-an-array/",
    youtubeLink: "",
    articleLink: ""
  },
  {
    title: "Reverse a linked list",
    topic: "Linked List",
    difficulty: "Easy",
    leetCodeLink: "https://leetcode.com/problems/reverse-linked-list/",
    youtubeLink: "",
    articleLink: ""
  },
  {
    title: "Detect Loop in linked list",
    topic: "Linked List",
    difficulty: "Medium",
    leetCodeLink: "https://leetcode.com/problems/linked-list-cycle/",
    youtubeLink: "",
    articleLink: ""
  }
];

const seedDB = async () => {
  try {
    console.log('Connecting to MongoDB...', process.env.MONGO_URI);
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected for Seeding');

    await Problem.deleteMany({});
    await Problem.insertMany(problems);
    console.log('Database Seeded!');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedDB();
