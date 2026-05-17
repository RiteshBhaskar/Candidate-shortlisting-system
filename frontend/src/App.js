// import { useEffect, useState } from "react";

// import API from "./services/api";

// import CandidateForm from "./components/CandidateForm";
// import CandidateList from "./components/CandidateList";
// import MatchForm from "./components/MatchForm";
// import AIShortlist from "./components/AIShortlist";


// function App() {

//   const [candidates, setCandidates] = useState([]);

//   const [matchedCandidates, setMatchedCandidates] =
//     useState([]);

//   const [aiRecommendation, setAIRecommendation] =
//     useState("");


//   // FETCH ALL CANDIDATES
//   const fetchCandidates = async () => {

//     try {

//       const response = await API.get("/candidates");

//       setCandidates(response.data.candidates);

//     } catch (error) {
//       console.log(error);
//     }
//   };


//   useEffect(() => {
//     fetchCandidates();
//   }, []);


//   return (
//     <div style={styles.container}>

//       <h1 style={styles.heading}>
//         AI Candidate Shortlisting System
//       </h1>

//       <CandidateForm
//         fetchCandidates={fetchCandidates}
//       />

//       <MatchForm
//         setMatchedCandidates={setMatchedCandidates}
//       />

//       <AIShortlist
//         setAIRecommendation={setAIRecommendation}
//       />

//       <CandidateList candidates={candidates} />


//       {/* MATCH RESULTS */}

//       {matchedCandidates.length > 0 && (

//         <div style={styles.card}>

//           <h2>Matched Candidates</h2>

//           {matchedCandidates.map((candidate) => (

//             <div
//               key={candidate._id}
//               style={styles.resultCard}
//             >

//               <h3>{candidate.name}</h3>

//               <p>
//                 <strong>Match Score:</strong>{" "}
//                 {candidate.matchScore}%
//               </p>

//               <p>
//                 <strong>Ranking:</strong>{" "}
//                 {candidate.ranking}
//               </p>

//               <p>
//                 <strong>Matched Skills:</strong>{" "}
//                 {candidate.matchedSkills.join(", ")}
//               </p>

//             </div>
//           ))}
//         </div>
//       )}


//       {/* AI RESPONSE */}

//       {aiRecommendation && (

//         <div style={styles.card}>

//           <h2>AI Recommendation</h2>

//           <pre style={styles.aiBox}>
//             {aiRecommendation}
//           </pre>

//         </div>
//       )}

//     </div>
//   );
// }


// const styles = {

//   container: {
//     maxWidth: "1000px",
//     margin: "0 auto",
//     padding: "20px",
//     background: "#f4f4f4",
//     minHeight: "100vh",
//   },

//   heading: {
//     textAlign: "center",
//     marginBottom: "20px",
//   },

//   card: {
//     background: "#fff",
//     padding: "20px",
//     borderRadius: "10px",
//     marginBottom: "20px",
//   },

//   resultCard: {
//     border: "1px solid #ccc",
//     padding: "10px",
//     marginBottom: "10px",
//   },

//   aiBox: {
//     whiteSpace: "pre-wrap",
//     lineHeight: "1.5",
//   },
// };

// export default App;

import React, { useState, useEffect } from "react";
import API from "./services/api";
import CandidateForm from "./components/CandidateForm";
import CandidateList from "./components/CandidateList";
import MatchForm from "./components/MatchForm";
import AIShortlist from "./components/AIShortlist";
import "./App.css";
import ReactMarkdown from "react-markdown";

function App() {
  const [candidates, setCandidates] = useState([]);
  const [matchedCandidates, setMatchedCandidates] = useState([]);
  const [aiRecommendation, setAiRecommendation] = useState("");

  const fetchCandidates = async () => {
    try {
      const response = await API.get("/candidates");
      setCandidates(response.data.candidates);
    } catch (error) {
      console.error("Failed to fetch candidates:", error);
    }
  };

  useEffect(() => {
    fetchCandidates();
  }, []);

  const addCandidate = async (candidateData) => {
    await API.post("/candidates", candidateData);
    fetchCandidates();
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="container">
          <h1>AI Candidate Shortlisting System</h1>
          <p>Smart recruitment powered by artificial intelligence</p>
        </div>
      </header>

      <main className="container main-grid">
        <div className="left-column">
          <CandidateForm onSubmit={addCandidate} />
          <MatchForm candidates={candidates} onMatch={setMatchedCandidates} />
          <AIShortlist onRecommendation={setAiRecommendation} />
        </div>

        <div className="right-column">
          <CandidateList title="Candidate List" candidates={candidates} />
          {matchedCandidates.length > 0 && (
            <CandidateList
              title="Matched Candidates"
              candidates={matchedCandidates}
              variant="matched"
            />
          )}
          {aiRecommendation && (
            <div className="ai-card">
              <h3>🤖 AI Recommendation</h3>
             <div className="ai-output">

  <ReactMarkdown>
    {aiRecommendation}
  </ReactMarkdown>

</div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;