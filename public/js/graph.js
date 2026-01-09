// Graph container size
const width = 700;
const height = 450;

// Prepare nodes & links
const nodes = [{ id: "Target", group: "target" }];
const links = [];

exposures.forEach((exp, index) => {
  const nodeId = `${exp.type}-${index}`;
  nodes.push({
    id: nodeId,
    label: exp.value,
    group: exp.type
  });

  links.push({
    source: "Target",
    target: nodeId
  });
});

// SVG
const svg = d3
  .select("#graph")
  .append("svg")
  .attr("width", width)
  .attr("height", height);

// Simulation
const simulation = d3
  .forceSimulation(nodes)
  .force("link", d3.forceLink(links).id(d => d.id).distance(120))
  .force("charge", d3.forceManyBody().strength(-350))
  .force("center", d3.forceCenter(width / 2, height / 2));

// Links
const link = svg
  .append("g")
  .selectAll("line")
  .data(links)
  .enter()
  .append("line")
  .style("stroke", "#999")
  .style("stroke-width", 2);

// Nodes
const node = svg
  .append("g")
  .selectAll("circle")
  .data(nodes)
  .enter()
  .append("circle")
  .attr("r", d => (d.group === "target" ? 18 : 12))
  .attr("fill", d => {
    if (d.group === "target") return "#ff4757";
    if (d.group === "email") return "#1e90ff";
    if (d.group === "username") return "#2ed573";
    return "#ffa502";
  })
  .call(
    d3.drag()
      .on("start", dragstarted)
      .on("drag", dragged)
      .on("end", dragended)
  );

// Labels
const label = svg
  .append("g")
  .selectAll("text")
  .data(nodes)
  .enter()
  .append("text")
  .text(d => (d.group === "target" ? "Target" : d.label))
  .style("font-size", "11px")
  .style("fill", "#333");

// Tick update
simulation.on("tick", () => {
  link
    .attr("x1", d => d.source.x)
    .attr("y1", d => d.source.y)
    .attr("x2", d => d.target.x)
    .attr("y2", d => d.target.y);

  node
    .attr("cx", d => d.x)
    .attr("cy", d => d.y);

  label
    .attr("x", d => d.x + 15)
    .attr("y", d => d.y + 4);
});

// Drag functions
function dragstarted(event, d) {
  if (!event.active) simulation.alphaTarget(0.3).restart();
  d.fx = d.x;
  d.fy = d.y;
}

function dragged(event, d) {
  d.fx = event.x;
  d.fy = event.y;
}

function dragended(event, d) {
  if (!event.active) simulation.alphaTarget(0);
  d.fx = null;
  d.fy = null;
}
