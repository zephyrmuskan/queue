import React, { useState } from "react";
import QueueForm from "./components/QueueForm";
import QueueList from "./components/QueueList";
import Notification from "./components/Notification";
import { predictWaitTime } from "./services/predictor";

const App = () => {
  const [queue, setQueue] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [slots, setSlots] = useState([
    { id: 1, busy: false, user: null },
    { id: 2, busy: false, user: null }
  ]);

  // Add user to queue
  const addToQueue = (name, serviceType) => {
    const waitTime = predictWaitTime(queue.length);
    const newEntry = { id: Date.now(), name, serviceType, waitTime };

    const updatedQueue = [...queue, newEntry];
    setQueue(updatedQueue);
    setNotifications((prev) => [
      ...prev,
      `Hi ${name}, your estimated wait time is ${waitTime} minutes.`
    ]);

    // check slots after queue updates
    assignFromQueue(updatedQueue, slots);
  };

  // Assign users from queue to free slots
  const assignFromQueue = (queueSnapshot, slotsSnapshot) => {
    const updatedSlots = [...slotsSnapshot];
    const updatedQueue = [...queueSnapshot];
    const newNotifications = [];

    for (let i = 0; i < updatedSlots.length; i++) {
      if (!updatedSlots[i].busy && updatedQueue.length > 0) {
        const nextUser = updatedQueue.shift();
        updatedSlots[i] = { ...updatedSlots[i], busy: true, user: nextUser };
        newNotifications.push(
          `${nextUser.name} is now being served at Slot ${updatedSlots[i].id}`
        );
      }
    }

    setSlots(updatedSlots);
    setQueue(updatedQueue);
    if (newNotifications.length > 0) {
      setNotifications((prev) => [...prev, ...newNotifications]);
    }
  };

  // Free up a slot and immediately assign next user
  const serveSlot = (slotId) => {
    const updatedSlots = slots.map((s) =>
      s.id === slotId ? { ...s, busy: false, user: null } : s
    );
    setSlots(updatedSlots);

    setNotifications((prev) => [...prev, `Slot ${slotId} is now free.`]);

    // Assign next user if queue has people waiting
    assignFromQueue(queue, updatedSlots);
  };

  return (
    <div className="app">
      <h1>Smart Queue & Appointment System</h1>
      <QueueForm onAdd={addToQueue} />

      <div className="slots">
        <h2>Service Slots</h2>
        <ul>
          {slots.map((slot) => (
            <li key={slot.id}>
              {slot.busy ? (
                <>
                  <strong>Slot {slot.id}:</strong> Serving{" "}
                  {slot.user.name} ({slot.user.serviceType})
                  <button onClick={() => serveSlot(slot.id)}>Done</button>
                </>
              ) : (
                <strong>Slot {slot.id}:</strong>
              )}
            </li>
          ))}
        </ul>
      </div>

      <QueueList queue={queue} onServe={() => {}} />
      <Notification messages={notifications} />
    </div>
  );
};

export default App;
