export const MODEL_FACTS = {
  songCount: 11,
  trainSpectrograms: 5_292,
  testSpectrograms: 200,
  testCorrect: 194,
  totalParameters: 99_051,
  linearParameters: 1_419,
};

export const testAccuracy = () => MODEL_FACTS.testCorrect / MODEL_FACTS.testSpectrograms;

export const formatCount = (n: number) => n.toLocaleString("en-US");
