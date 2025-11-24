import React from "react";
import { FaToggleOn, FaTrash } from "react-icons/fa6";
import { IoAdd } from "react-icons/io5";
import { MdAddCircleOutline, MdOutlineToggleOff } from "react-icons/md";

class Tasks extends React.Component {
  constructor() {
    super();
    this.state = {
      Tasks: [
        { taskName: "Go to store", valid: false, id: Math.random() },
        { taskName: "Buy stuff", valid: false, id: Math.random() },
        { taskName: "Have lunch", valid: false, id: Math.random() },
      ],
      inputText: "",
      Theme: true,
    };
  }
  changeTheme = () => this.setState({ Theme: !this.state.Theme });
  addTask = () =>
    this.state.inputText === ""
      ? alert("Write down your task !")
      : this.setState({
          Tasks: [
            ...this.state.Tasks,
            { taskName: this.state.inputText, valid: false, id: Math.random() },
          ],
          inputText: "",
          Theme: true,
        });
  handleTask = (a) =>
    this.setState({
      Tasks: this.state.Tasks.map((el, i, t) =>
        el.id === a ? { ...el, done: !el.done } : el
      ),
    });
  handleDelete = (a) =>
    this.setState({
      Tasks: this.state.Tasks.filter((el, i, t) => el.id !== a),
    });
  componentDidUpdate() {}
  render() {
    return (
      <div className= {this.state.Theme? "main-container" : "main-container-white"}>
        <button onClick={this.changeTheme}>
          {this.state.Theme ? (
            <MdOutlineToggleOff className="icon" />
          ) : (
            <FaToggleOn className="icon-white" />
          )}
        </button>
        <div>
          <div className="title-container">
            <h1>To Do List</h1>
            <p>You have {this.state.Tasks.length} tasks left !</p>
          </div>
          <div className="Tasks-container">
            {this.state.Tasks.map((el, i, t) => (
              <div key={i} className="Tasks">
                <h4 className={el.done ? "done" : ""}>{el.taskName}</h4>
                <div>
                  <button onClick={() => this.handleTask(el.id)}>
                    <IoAdd
                      className={this.state.Theme ? "icon" : "icon-white"}
                    />
                  </button>
                  <button onClick={() => this.handleDelete(el.id)}>
                    <FaTrash
                      className={this.state.Theme ? "icon" : "icon-white"}
                    />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="add-task">
          <input
            id="input-field"
            className={this.state.Theme? "input-field" : "input-field-white"}
            type="text"
            value={this.state.inputText}
            onChange={(e) => this.setState({ inputText: e.target.value })}
          />
          <button onClick={this.addTask}>
            <MdAddCircleOutline
              className={this.state.Theme ? "icon" : "icon-white"}
            />
          </button>
        </div>
      </div>
    );
  }
}

export default Tasks;
