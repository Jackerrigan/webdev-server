"use client";
import { useState } from "react";

export default function WorkingWithRemoteObjects() {
  const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
  const [assignment, setAssignment] = useState({
    id: 1,
    title: "NodeJS Assignment",
    description: "Create a NodeJS server with ExpressJS",
    due: "2021-10-10",
    completed: false,
    score: 0,
  });
  const [myAssignment, setMyAssignment] = useState({
    id: 2,
    title: "custom assignment",
    description: "Do whatever the hell you want",
    due: "2030-01-01",
    completed: true,
    score: 100,
  });
  const ASSIGNMENT_API_URL = `${HTTP_SERVER}/lab5/assignment`;
  const MY_ASSIGNMENT_API_URL = `${HTTP_SERVER}/lab5/module`;

  return (
    <div>
      <h3>Working with Objects</h3>
      <h4>Retrieving Objects</h4>
      <a
        id="wd-retrieve-assignments"
        className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
        href={`${HTTP_SERVER}/lab5/assignment`}
      >
        Get Assignment
      </a>
      <h4>Retrieving Properties</h4>
      <a
        id="wd-retrieve-assignment-title"
        href={`${HTTP_SERVER}/lab5/assignment/title`}
      >
        Get Title
      </a>
      <h4>Updating Properties</h4>
      <a
        id="wd-update-assignment-title"
        href={`${ASSIGNMENT_API_URL}/title/${assignment.title}`}
      >
        Update Title
      </a>
      <input
        id="wd-assignment-title"
        value={assignment.title}
        onChange={(e) =>
          setAssignment({ ...assignment, title: e.target.value })
        }
      />
      <h4>Module on your own</h4>
      <a id="wd-get-my-assignment" href={MY_ASSIGNMENT_API_URL}>
        Get Module
      </a>
      <br />
      <a
        id="wd-get-my-assignment-title"
        href={`${MY_ASSIGNMENT_API_URL}/title`}
      >
        Get Title
      </a>
      <a
        id="wd-set-my-assignment-title"
        href={`${MY_ASSIGNMENT_API_URL}/title/${myAssignment.title}`}
      >
        Set Title
      </a>
      <input
        id="wd-my-assignment-title"
        value={myAssignment.title}
        onChange={(e) =>
          setMyAssignment({ ...myAssignment, title: e.target.value })
        }
      />
      <br />
      <a
        id="wd-get-my-assignment-score"
        href={`${MY_ASSIGNMENT_API_URL}/score`}
      >
        Get Score
      </a>
      <a
        id="wd-set-my-assignment-score"
        href={`${MY_ASSIGNMENT_API_URL}/score/${myAssignment.score}`}
      >
        Set Score
      </a>
      <input
        id="wd-my-assignment-score"
        type="number"
        value={myAssignment.score}
        onChange={(e) =>
          setMyAssignment({ ...myAssignment, score: Number(e.target.value) })
        }
      />
      <br />
      <a
        id="wd-get-my-assignment-completed"
        href={`${MY_ASSIGNMENT_API_URL}/completed`}
      >
        Get Completed
      </a>
      <a
        id="wd-set-my-assignment-completed"
        href={`${MY_ASSIGNMENT_API_URL}/completed/${myAssignment.completed}`}
      >
        Set Completed
      </a>
      <input
        id="wd-my-assignment-completed"
        type="checkbox"
        checked={myAssignment.completed}
        onChange={(e) =>
          setMyAssignment({ ...myAssignment, completed: e.target.checked })
        }
      />
      <br />
      <a
        id="wd-get-my-assignment-description"
        href={`${MY_ASSIGNMENT_API_URL}/description`}
      >
        Get Description
      </a>
      <a
        id="wd-set-my-assignment-description"
        href={`${MY_ASSIGNMENT_API_URL}/title/${myAssignment.description}`}
      >
        Set Description
      </a>
      <input
        id="wd-my-assignment-description"
        value={myAssignment.description}
        onChange={(e) =>
          setMyAssignment({ ...myAssignment, description: e.target.value })
        }
      />
      <br />
    </div>
  );
}
