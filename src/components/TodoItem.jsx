import { RxCross1 } from "react-icons/rx";
function TodoItem({ todoName, todoDate, onDeleteClick }) {
  return (
    <div classNameName="container">
      <div classNameName="row">
        <div classNameName="col-6">{todoName}</div>
        <div classNameName="col-4">{todoDate}</div>
        <div classNameName="col-2">
          <button
            type="button"
            classNameName="btn btn-danger kg-button "
            onClick={() => onDeleteClick(todoName)}
          >
            <RxCross1 />
          </button>
        </div>
      </div>
    </div>
  );
}

export default TodoItem;
