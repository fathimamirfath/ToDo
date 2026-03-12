import { useState } from "react";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { TiTick } from "react-icons/ti";
import { v4 as uuidv4 } from "uuid";

const Todo1 = () => {

  const [inputData, setInputData] = useState("");
  const [inputEdit, setInputEdit] = useState("");
  const [allData, setAllData] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [filter, setFilter] = useState("all"); // all | completed | pending

  const onSum = () => {
    if (!inputData.trim()) return;

    setAllData([
      ...allData,
      { id: uuidv4(), text: inputData, isCom: false }
    ]);
    setInputData("");
  };

  const onHandledit = (id) => {
    const ed = allData.find(item => item.id === id);
    setInputEdit(ed.text);
    setEditIndex(id);
  };

  const onSubmit = () => {
    setAllData(allData.map(item =>
      item.id === editIndex ? { ...item, text: inputEdit } : item
    ));
    setEditIndex(null);
    setInputEdit("");
  };

  const onCompleted = (id) => {
    setAllData(allData.map(item =>
      item.id === id ? { ...item, isCom: !item.isCom } : item
    ));
  };

  const Dlt = (id) => {
    setAllData(allData.filter(item => item.id !== id));
  };

  const filteredData =
    filter === "completed"
      ? allData.filter(item => item.isCom)
      : filter === "pending"
      ? allData.filter(item => !item.isCom)
      : allData;

  return (
    <div className="bg">
      <div className="heading">
        <h1>COURSE TO-DO LIST</h1>
      </div>

      <div className="inputbox">
        <input
          type="text"
          className="box"
          placeholder="Add todo list..."
          value={inputData}
          onChange={e => setInputData(e.target.value)}
        />
        <button onClick={onSum}>Add</button>
      </div>

      {editIndex !== null && (
        <div className="inputbox2">
          <input
            type="text"
            className="upbox"
            value={inputEdit}
            onChange={e => setInputEdit(e.target.value)}
          />
          <button onClick={onSubmit}>Update</button>
        </div>
      )}

      <div className="ACP">
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
        <button onClick={() => setFilter("pending")}>Pending</button>
      </div>

      <div className="ECD">
        {filteredData.map(value => (
          <div className="value" key={value.id}>
            {value.isCom ? <del>{value.text}</del> : <p>{value.text}</p>}

            <div className="icons">
              <span>
                <button onClick={() => onHandledit(value.id)}>
                  <FaEdit />
                </button>
                <button onClick={() => onCompleted(value.id)}>
                  <TiTick />
                </button>
              </span>
              <button onClick={() => Dlt(value.id)}>
                <MdDelete />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Todo1;
