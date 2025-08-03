import { useReducer, useRef } from "react";

export const ToDoList = () => {
  const inputRef = useRef(null);
  const getId = () => new Date().getMilliseconds();
  const openInput = () => (
    (inputRef.current.style.transform = "translateY(0px)"),
    (inputRef.current.style.position = "unset"),
    (inputRef.current.style.visibility = "visible")
  );
  const reducer = (state, action) => {
    action.target.preventDefault();
    switch (action.type) {
      case "addToDO":
        const to = action.target.target[0].value;
        action.target.target[0].value = "";
        return to !== ""
          ? [
              ...state,
              {
                toDo: to,
                id: getId(),
                checked: false,
              },
            ]
          : [...state];
      case "delete":
        return [
          ...state.filter(
            (el) =>
              el.id !==
              Number(action.target.target.parentElement.firstChild.innerHTML)
          ),
        ];
      case "check":
        state.map((el) => {
          return el.id ===
            Number(action.target.target.parentElement.firstChild.innerHTML)
            ? el.checked === true
              ? ((action.target.target.parentElement.children[1].style.textDecoration =
                  "none"),
                (el.checked = false))
              : ((action.target.target.parentElement.children[1].style.textDecoration =
                  "line-through"),
                (el.checked = true))
            : el.checked === false
            ? (el.checked = false)
            : (el.checked = true);
        });
        return [...state];
    }
  };
  const [state, dispatch] = useReducer(reducer, []);
  return (
    <div className="main todoMain">
      <div className="todo">
        <div
          className="addToDo button"
          ref={inputRef}
          onClick={() => openInput()}
        >
          + Add to do
        </div>
        <form
          action=""
          className="adding"
          onSubmit={(e) => dispatch({ type: "addToDO", target: e })}
          ref={inputRef}
        >
          <input type="text" placeholder="Write to do..." />
          <button>Add</button>
        </form>
        <div className="todos">
          {state.map((el) => {
            return (
              <div className="list" key={el.id}>
                <h3>{el.id}</h3>
                <h1>{el.toDo}</h1>
                <input
                  checked={el.checkedx}
                  onChange={(e) => dispatch({ type: "check", target: e })}
                  type="checkbox"
                />
                <div
                  onClick={(e) => dispatch({ type: "delete", target: e })}
                  className="button"
                >
                  Delete
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
