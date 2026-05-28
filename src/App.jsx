import React, { useState } from "react";

function App() {
  const [title, settitle] = useState("");
  const [Content, setContent] = useState("");

  const [Task, setTask] = useState([]);

  // ADD NOTE

  const SubmitHandler = (e) => {
    e.preventDefault();

    if (title.trim() === "" || Content.trim() === "") {
      return;
    }

    const copyTask = [...Task];

    copyTask.push({
      title,
      Content,
    });

    setTask(copyTask);

    settitle("");
    setContent("");
  };

  // DELETE NOTE

  const DeleteHandler = (idx) => {
    const copyTask = [...Task];

    copyTask.splice(idx, 1);

    setTask(copyTask);
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-[#0f172a] via-[#111827] to-[#1e293b] text-white overflow-hidden">
      {/* LEFT SIDE */}

      <div className="w-1/2 p-10 flex flex-col justify-start backdrop-blur-xl bg-white/5 border-r border-white/10">
        <h1 className="text-6xl font-black tracking-tight mb-4 bg-gradient-to-r from-[#f8e7c7] to-[#d6b98c] bg-clip-text text-transparent">
          Notes App
        </h1>

        <p className="text-zinc-400 mb-12 text-lg leading-relaxed max-w-lg">
          Capture your thoughts beautifully with smooth and aesthetic note
          keeping.
        </p>

        <form
          onSubmit={(e) => {
            SubmitHandler(e);
          }}
        >
          <div className="flex flex-col gap-6">
            {/* TITLE INPUT */}

            <input
              type="text"
              placeholder="Enter Notes Heading"
              className="
          border
          border-white/10
          rounded-3xl
          px-6
          py-5
          bg-white/5
          backdrop-blur-xl
          outline-none
          text-white
          text-lg
          placeholder:text-zinc-500
          focus:border-[#d6b98c]
          focus:bg-white/10
          transition-all
          duration-300
          shadow-2xl
          "
              value={title}
              onChange={(e) => {
                settitle(e.target.value);
              }}
            />

            {/* CONTENT INPUT */}

            <textarea
              className="
          border
          border-white/10
          rounded-3xl
          px-6
          py-5
          bg-white/5
          backdrop-blur-xl
          outline-none
          h-60
          resize-none
          text-white
          text-lg
          placeholder:text-zinc-500
          focus:border-[#d6b98c]
          focus:bg-white/10
          transition-all
          duration-300
          shadow-2xl
          "
              placeholder="Write Details"
              value={Content}
              onChange={(e) => {
                setContent(e.target.value);
              }}
            ></textarea>

            {/* BUTTON */}

            <button
              className="
          bg-gradient-to-r
          from-[#f8e7c7]
          to-[#d6b98c]
          text-black
          font-black
          py-5
          rounded-3xl
          hover:scale-[1.02]
          hover:shadow-[0_20px_50px_rgba(214,185,140,0.25)]
          transition-all
          duration-300
          text-lg
          "
            >
              Add Note
            </button>
          </div>
        </form>
      </div>

      {/* RIGHT SIDE */}

      <div className="w-1/2 p-10 overflow-auto bg-[#081120]">
        <h1 className="font-black mb-10 text-4xl tracking-tight text-[#f8e7c7]">
          Recent Notes
        </h1>

        {/* NOTES CONTAINER */}

        <div className="flex flex-wrap items-start justify-start gap-10">
          {Task.length === 0 ? (
            <div className="text-zinc-500 text-xl mt-10">
              No notes added yet...
            </div>
          ) : (
            Task.map(function (elem, idx) {
              return (
                <div
                  key={idx}
                  className="
              relative
              h-[370px]
              w-[260px]
              rounded-[40px]
              bg-gradient-to-br
              from-[#f8e7c7]
              via-[#ecd6ad]
              to-[#d6b98c]
              shadow-[0_25px_60px_rgba(0,0,0,0.25)]
              p-7
              overflow-hidden
              transition-all
              duration-500
              hover:scale-105
              hover:-translate-y-3
              "
                >
                  {/* TOP SHINE */}

                  <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-transparent pointer-events-none"></div>

                  {/* NOTE CONTENT */}

                  <div className="relative z-10 h-full flex flex-col justify-between">
                    <div>
                      <h3 className="leading-tight text-3xl font-black text-[#2d1f12] break-words">
                        {elem.title}
                      </h3>

                      <p className="mt-6 leading-7 font-semibold text-[#5b4632] break-words text-[16px]">
                        {elem.Content}
                      </p>
                    </div>

                    {/* DELETE BUTTON */}

                    <button
                      onClick={() => {
                        DeleteHandler(idx);
                      }}
                      className="
                  self-center
                  bg-[#2d1f12]
                  hover:bg-black
                  text-white
                  text-sm
                  px-5
                  py-3
                  rounded-full
                  font-bold
                  shadow-xl
                  transition-all
                  duration-300
                  hover:scale-105
                  "
                    >
                      Delete
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
