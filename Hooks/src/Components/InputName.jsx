import { useState } from "react";

function InputName() {
  let [form, setForm] = useState({ first: "", last: "" });

  function first(e) {
    setForm((prev)=>({ ...prev, first: e.target.value }));
  }

  function last(e) {
    setForm((prev)=>({ ...prev, last: e.target.value }));
  }

  return (
    <>
      <input
        type="text"
        value={form.first}
        placeholder="enter firstname"
        onChange={first}
        // {(e) => setForm({ ...e, first: e.target.value })}
      />
      <p>{form.first}</p>
      <input
        type="text"
        value={form.last}
        placeholder="enter lastname"
        onChange={last}
        // {(e) => setForm({ ...e, last: e.target.value })}
      />
      <p>{form.last}</p>
    </>
  );
}

export default InputName;
