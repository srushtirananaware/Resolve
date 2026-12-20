import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function TicketTable({ tickets = [] }) {
  if (!tickets.length) return <div className="empty-state"><div className="empty-icon">✓</div><strong>You're all caught up</strong><span>No tickets match this view.</span></div>;
  return <div className="table-wrap"><table><thead><tr><th>Ticket</th><th>Subject</th><th>Priority</th><th>Status</th><th>Updated</th><th/></tr></thead><tbody>{tickets.map(ticket => <tr key={ticket._id}><td><span className="ticket-number">{ticket.ticketNumber}</span></td><td><Link className="ticket-title" to={`/tickets/${ticket._id}`}>{ticket.title}</Link><span className="table-subtitle">{ticket.category?.replace('_',' ')}</span></td><td><span className={`priority priority-${ticket.priority}`}>{ticket.priority}</span></td><td><span className={`status status-${ticket.status}`}>{ticket.status?.replace('_',' ')}</span></td><td className="date-cell">{new Date(ticket.updatedAt).toLocaleDateString()}</td><td><Link to={`/tickets/${ticket._id}`} className="table-arrow"><ArrowUpRight size={16}/></Link></td></tr>)}</tbody></table></div>;
}