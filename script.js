class Button {
  constructor() {
    const btn = document.querySelector(".btn");
    this.hello = "hello";
    btn.addEventListener("click", this.handleBtnClick.bind(this));
  }

  handleBtnClick() {
    console.log(this.hello);
  }
}

new Button();
