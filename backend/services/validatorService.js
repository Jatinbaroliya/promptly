export const validateScenarios = (scenarios) => {
  const happy = [];
  const negative = [];

  if (scenarios.includes("Successful")) happy.push("Successful Flow");
  if (scenarios.includes("wrong") || scenarios.includes("invalid"))
    negative.push("Negative Flow");

  return { happy, negative };
};
