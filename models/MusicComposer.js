const mongoose = require("mongoose");

const musicComposerSchema = new mongoose.Schema(
  {
    Gender: {
      type: String,
      required: true,
    },
    Age: {
      type: Number,
      required: true,
    },
    Country: {
      type: String,
      required: true,
    },
    SignupDate: {
      type: Date,
      required: true,
    },
    Timestamp: {
      type: Date,
      required: true,
    },
    "Primary streaming service": {
      type: String,
      required: true,
    },
    "Hours per day": {
      type: Number,
      required: true,
    },
    "While working": {
      type: String,
      required: true,
    },
    Instrumentalist: {
      type: String,
      required: true,
    },
    Composer: {
      type: String,
      required: true,
    },
    "Fav genre": {
      type: String,
      required: true,
    },
    Exploratory: {
      type: String,
      required: true,
    },
    "Foreign languages": {
      type: String,
      required: true,
    },
    BPM: {
      type: Number,
      required: true,
    },
    "Frequency [Classical]": {
      type: String,
      required: true,
    },
    "Frequency [Country]": {
      type: String,
      required: true,
    },
    "Frequency [EDM]": {
      type: String,
      required: true,
    },
    "Frequency [Folk]": {
      type: String,
      required: true,
    },
    "Frequency [Gospel]": {
      type: String,
      required: true,
    },
    "Frequency [Hip hop]": {
      type: String,
      required: true,
    },
    "Frequency [Jazz]": {
      type: String,
      required: true,
    },
    "Frequency [K pop]": {
      type: String,
      required: true,
    },
    "Frequency [Latin]": {
      type: String,
      required: true,
    },
    "Frequency [Lofi]": {
      type: String,
      required: true,
    },
    "Frequency [Metal]": {
      type: String,
      required: true,
    },
    "Frequency [Pop]": {
      type: String,
      required: true,
    },
    "Frequency [R&B]": {
      type: String,
      required: true,
    },
    "Frequency [Rap]": {
      type: String,
      required: true,
    },
    "Frequency [Rock]": {
      type: String,
      required: true,
    },
    "Frequency [Video game music]": {
      type: String,
      required: true,
    },
    Anxiety: {
      type: String,
      required: true,
    },
    Depression: {
      type: String,
      required: true,
    },
    Insomnia: {
      type: String,
      required: true,
    },
    OCD: {
      type: String,
      required: true,
    },
    "Music effects": {
      type: String,
      required: true,
    },
    Permissions: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

// Export schema, not model (model will be created with specific connection)
module.exports = musicComposerSchema;
