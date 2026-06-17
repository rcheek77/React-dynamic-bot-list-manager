import React, { useState } from 'react';

const BotListManager = () => {
  const [bots, setBots] = useState([
    { id: 1, name: "Email Extractor", status: "Running", task: "Extracting emails" },
    { id: 2, name: "Notification Sender", status: "Completed", task: "Sending notifications" },
    { id: 3, name: "Data Analyzer", status: "Stopped", task: "Analyzing data" }
  ]);

  const triggerJob = () => {
    const newBot = {
      id: bots.length + 1,
      name: `New Bot ${bots.length + 1}`,
      status: "Running",
      task: "Processing new job"
    };
    
    setBots([...bots, newBot]);
    
  };

  return (
    <div>
      <h1>Bot List Manager</h1>
      <button onClick={triggerJob}>Trigger job</button> 
      <br />

      <ul>
        {bots.map(bot => (
          <span key={bot.id}>
            <li>{bot.id} - {bot.name} - {bot.status}</li>
          </span>
        ))}
      </ul>
    </div>
  );
};

export default BotListManager;
