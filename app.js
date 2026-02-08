// const heading=React.createElement("h1",{id:"heading"},"hello world"); //1.tag 2.object use to gives attributes to the class  3.content
//     const root=ReactDOM.createRoot(document.getElementById("id"));
//     rootres.render(heading);


/* {<div id="parent">
    <div id="child">
        <h1>tihis is ashok</h1>
    </div>
</div>} */   

const heading = React.createElement(
  "div",
  { id: "parent" },
  React.createElement(
    "div",
    { id: "child" },
    [
      React.createElement("h1", {}, "ashokuuu"),
      React.createElement("h1", {}, "ashu")
    ]
  )
);

console.log(heading);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(heading);

