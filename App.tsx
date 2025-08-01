import { Component } from "react";

type State = {
  isOpen: boolean;
};

class App extends Component<Record<string, never>, State> {
  constructor(props: Record<string, never>) {
    super(props); // ✅ Correctly pass props to super
    console.log("Constructor", this);

    this.state = {
      isOpen: false,
    };
  }

  handleButton1Click() {
    console.log("handleButton1Click", this);
    // this.setState((prevState) => ({ isOpen: !prevState.isOpen }));
  }

  handleButton2Click() {
    console.log("handleButton2Click", this);
  }

  render() {
    return (
      <>
        <button onClick={this.handleButton1Click}>
          this.handleButton1Click
        </button>
        <button onClick={this.handleButton2Click.bind(this)}>
          this.handleButton2Click.bind(this)
        </button>
        <button
          onClick={function () {
            console.log("handleButton1Click", this);
          }}
        >
          Inline Funtion
        </button>
        <button
          onClick={() => {
            console.log("handleButton1Click", this);
          }}
        >
          Inline Arrow Funtion
        </button>
        {/* <p>{this.state.isOpen ? "Open" : "Close"}</p> */}
      </>
    );
  }
}

export default App;
