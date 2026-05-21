"use client";

import { useState } from "react";
const students = [
{
name: "Sophia",
subject: "Algebra 1",
},
{
name: "Ethan",
subject: "English",
},
{
name: "Mia",
subject: "Geometry",
},
];

export default function Home() {
const [selectedStudent, setSelectedStudent] = useState(students[0]);
const [notes, setNotes] = useState("");
const [summary, setSummary] = useState("");
const [plan, setPlan] = useState("");
const [homework, setHomework] = useState("");

const generateAI = async () => {
const res = await fetch("/api/generate", {
method: "POST",
headers: {
"Content-Type": "application/json",
},
body: JSON.stringify({
notes,
}),
});

const data = await res.json();

setSummary(data.response);
};


return ( <main className="min-h-screen bg-pink-100 p-10"> <div className="bg-white p-8 rounded-3xl shadow-xl max-w-2xl">

```
    <h1 className="text-4xl font-bold mb-4">
      TutorFlow
    </h1>

    <p className="text-neutral-600 mb-6">
      Student Dashboard
    </p>
<div className="flex gap-3 mb-6">
  {students.map((student) => (
    <button
      key={student.name}
      onClick={() => setSelectedStudent(student)}
      className="bg-neutral-100 hover:bg-neutral-200 px-4 py-3 rounded-2xl"
    >
      <p className="font-semibold">
        {student.name}
      </p>

```
  <p className="text-sm text-neutral-500">
    {student.subject}
  </p>
</button>

))}

</div>

    <div className="bg-neutral-100 p-6 rounded-2xl mb-4">
      <h2 className="font-semibold text-xl mb-2">
        {selectedStudent.name}
      </h2>

      <p>{selectedStudent.subject}</p>
    </div>

    <textarea
      placeholder="Session Notes"
      value={notes}
      onChange={(e) => setNotes(e.target.value)}
      className="w-full p-4 rounded-2xl border mb-4 min-h-[150px]"
    />

    <button
      onClick={generateAI}
      className="bg-black text-white px-6 py-3 rounded-2xl mb-6"
    >
      ✨ Generate AI Plan
    </button>

    <div className="bg-neutral-100 p-4 rounded-2xl mb-4">
      <h3 className="font-semibold mb-2">
        Session Summary
      </h3>

      <p>{summary}</p>
    </div>

    <div className="bg-neutral-100 p-4 rounded-2xl mb-4">
      <h3 className="font-semibold mb-2">
        Next Session Plan
      </h3>

      <p>{plan}</p>
    </div>

    <div className="bg-neutral-100 p-4 rounded-2xl">
      <h3 className="font-semibold mb-2">
        Homework Assignment
      </h3>

      <p>{homework}</p>
    </div>

  </div>
</main>
);
}
