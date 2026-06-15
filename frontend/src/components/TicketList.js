import React, { useEffect, useState } from "react";
import axios from "axios";
import './TicketList.css';

function TicketList() {
    const [items, setItems] = useState([]);
    const fetchItems = async () => {
        try {
            const response = await axios.get(
                "http://localhost:5000/api/ticket"
            );
            setItems(response.data);
        } catch (error) {
            console.error("Error fetching items", error);
        }
    };

    useEffect(() => {
        fetchItems();
        window.addEventListener('ticketCreated',fetchItems);
          return () => {
          window.removeEventListener("ticketCreated", fetchItems);
        };
    }, []);
    const updateTicket = async (ticket_id, newstate) => {
        try {
            await axios.patch(`http://localhost:5000/api/ticket/${ticket_id}`, { status: newstate });
            setItems(prevTickets => 
                prevTickets.map(ticket => 
                    ticket._id === ticket_id ? { ...ticket, status: newstate } : ticket
                )
            );
        } catch (error) {
            alert("error while Updating");
        }
    };
    const deleteTicket =async(id)=>{
        try{
            await axios.delete(`http://localhost:5000/api/ticket/${id}`);
            setItems(prevTickets=>prevTickets.filter(ticket=>ticket._id!==id));
        }catch(err){
            alert("Error in deleting the ticket");
        }
    }

    return (
        <div>
            <h2>Ticket List</h2>
            {items.map((item) => (
                <div
                    key={item._id} >
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <p>
                     <strong>Priority:</strong> {item.priority}
                    </p>
                     <p>
                         <b>Status:</b> {item.status}
                        </p>
                    <p>
                    <strong>Created By:</strong> {item.createdBy}
                    </p>
                    <div className='Ticket-buttons'>
                            <button onClick={() => updateTicket(item._id, 'Progress')}>PROGRESS</button>
                            <button onClick={() => updateTicket(item._id, 'Resolved')}>RESOLVED</button>
                            <button onClick={() => deleteTicket(item._id, 'Delete')}>Delete</button>
                        </div>

                </div>
                
            ))}
        </div>
    );
}

export default TicketList;