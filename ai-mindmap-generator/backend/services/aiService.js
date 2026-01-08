export async function generateMindMap(topic) {
  return {
    topic: topic,
    subtopics: [
      {
        name: "Process Management",
        points: ["PCB", "Scheduling", "Threads"]
      },
      {
        name: "Memory Management",
        points: ["Paging", "Segmentation"]
      }
    ]
  };
}
