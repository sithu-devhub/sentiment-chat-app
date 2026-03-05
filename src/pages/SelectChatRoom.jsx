// Author 
// Name: Jayasinghege Don Madhusha Sithumini Jayasinghe 
// Student ID: 22466972

// import React, { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import axios from 'axios';

// function SelectChatRoom() {
//   const [chatrooms, setChatrooms] = useState([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const fetchChatrooms = async () => {
//       try {
//         const response = await axios.get('http://54.206.156.195:8000/api/messages/getchatroom');
//         // Wrap in array if API returns a single object
//         const data = Array.isArray(response.data) ? response.data : [response.data];
//         setChatrooms(data);
//       } catch (error) {
//         console.error('Error fetching chatrooms:', error);
//       }
//     };

//     fetchChatrooms();
//   }, []);

//   const handleClick = (id) => {
//     navigate(`/chat/${id}`);
//   };

//   return (
//     <div className="container">
//       <h2>Select a Chatroom</h2>
//       <div className="chatroom-grid">
//         {chatrooms.map((room) => (
//           <div key={room.id} className="chatroom-tile" onClick={() => handleClick(room.id)}>
//             <h3>{room.name}</h3>
//             <p>{room.description}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default SelectChatRoom;
