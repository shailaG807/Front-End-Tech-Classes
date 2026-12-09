
import { useEffect, useState } from "react";
import {
  CalendarDays,
  Clock,
  Users,
  UserCheck,
  UserX,
  Search,
  LogIn,
  LogOut,
} from "lucide-react";

const getToday = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const sampleAttendance = [
  {
    id: 1,
    name: "Rahul Sharma",
    department: "IT",
    status: "Present",
    checkIn: "09:05 AM",
    checkOut: "",
  },
  {
    id: 2,
    name: "Priya Rao",
    department: "HR",
    status: "Present",
    checkIn: "09:15 AM",
    checkOut: "",
  },
  {
    id: 3,
    name: "Amit Kumar",
    department: "Finance",
    status: "Absent",
    checkIn: "",
    checkOut: "",
  },
  {
    id: 4,
    name: "Sneha Patil",
    department: "Marketing",
    status: "On Leave",
    checkIn: "",
    checkOut: "",
  },
];

const getInitialRecords = () => {
  const saved = localStorage.getItem("attendanceData");

  if (saved) {
    return JSON.parse(saved);
  }

  return [
    {
      date: getToday(),
      employees: sampleAttendance,
    },
  ];
};

const getCurrentTime = () =>
  new Date().toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

function Attendance() {
  const [records, setRecords] = useState(getInitialRecords);
  const [selectedDate, setSelectedDate] = useState(getToday());
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    localStorage.setItem("attendanceData", JSON.stringify(records));
  }, [records]);

  const selectedRecord = records.find(
    (record) => record.date === selectedDate
  );

  const employees = selectedRecord?.employees || [];

  const updateAttendance = (employeeId, updates) => {
    setRecords((previousRecords) => {
      const recordExists = previousRecords.some(
        (record) => record.date === selectedDate
      );

      if (!recordExists) {
        return [
          ...previousRecords,
          {
            date: selectedDate,
            employees: [],
          },
        ];
      }

      return previousRecords.map((record) =>
        record.date === selectedDate
          ? {
              ...record,
              employees: record.employees.map((employee) =>
                employee.id === employeeId
                  ? { ...employee, ...updates }
                  : employee
              ),
            }
          : record
      );
    });
  };

  const markAttendance = (employeeId, status) => {
    updateAttendance(employeeId, {
      status,
      checkIn: status === "Present" ? getCurrentTime() : "",
      checkOut: "",
    });
  };

  const handleCheckIn = (employeeId) => {
    updateAttendance(employeeId, {
      status: "Present",
      checkIn: getCurrentTime(),
      checkOut: "",
    });
  };

  const handleCheckOut = (employeeId) => {
    updateAttendance(employeeId, {
      checkOut: getCurrentTime(),
    });
  };

  const filteredEmployees = employees.filter((employee) => {
    const matchesSearch =
      employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.department.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || employee.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const total = employees.length;
  const present = employees.filter(
    (employee) => employee.status === "Present"
  ).length;
  const absent = employees.filter(
    (employee) => employee.status === "Absent"
  ).length;
  const onLeave = employees.filter(
    (employee) => employee.status === "On Leave"
  ).length;

  return (
    <div className="attendance-page">
      <div className="attendance-header">
        <div>
          <h1>Attendance Management</h1>
          <p>Track employee attendance and working hours.</p>
        </div>

        <div className="attendance-date-picker">
          <CalendarDays size={18} />
          <input
            type="date"
            value={selectedDate}
            onChange={(event) => setSelectedDate(event.target.value)}
          />
        </div>
      </div>

      <div className="attendance-stats">
        <div className="attendance-stat-card">
          <div className="attendance-stat-icon purple">
            <Users size={22} />
          </div>
          <div>
            <p>Total Employees</p>
            <h2>{total}</h2>
          </div>
        </div>

        <div className="attendance-stat-card">
          <div className="attendance-stat-icon green">
            <UserCheck size={22} />
          </div>
          <div>
            <p>Present</p>
            <h2>{present}</h2>
          </div>
        </div>

        <div className="attendance-stat-card">
          <div className="attendance-stat-icon red">
            <UserX size={22} />
          </div>
          <div>
            <p>Absent</p>
            <h2>{absent}</h2>
          </div>
        </div>

        <div className="attendance-stat-card">
          <div className="attendance-stat-icon orange">
            <CalendarDays size={22} />
          </div>
          <div>
            <p>On Leave</p>
            <h2>{onLeave}</h2>
          </div>
        </div>
      </div>

      <div className="attendance-toolbar">
        <div className="attendance-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search employee or department..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>

        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Present">Present</option>
          <option value="Absent">Absent</option>
          <option value="On Leave">On Leave</option>
        </select>
      </div>

      <div className="attendance-table-card">
        <div className="attendance-table-heading">
          <div>
            <h2>Daily Attendance</h2>
            <p>Attendance records for {selectedDate}</p>
          </div>
          <span>{filteredEmployees.length} records</span>
        </div>

        <div className="attendance-table-scroll">
          <table className="attendance-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Department</th>
                <th>Check In</th>
                <th>Check Out</th>
                <th>Status</th>
                <th>Mark Attendance</th>
                <th>Time Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredEmployees.map((employee) => (
                <tr key={employee.id}>
                  <td>
                    <strong>{employee.name}</strong>
                  </td>
                  <td>{employee.department}</td>
                  <td>{employee.checkIn || "--"}</td>
                  <td>{employee.checkOut || "--"}</td>
                  <td>
                    <span
                      className={`attendance-status ${employee.status
                        .toLowerCase()
                        .replace(" ", "-")}`}
                    >
                      {employee.status}
                    </span>
                  </td>
                  <td>
                    <select
                      value={employee.status}
                      onChange={(event) =>
                        markAttendance(employee.id, event.target.value)
                      }
                      className="attendance-status-select"
                    >
                      <option value="Present">Present</option>
                      <option value="Absent">Absent</option>
                      <option value="On Leave">On Leave</option>
                    </select>
                  </td>
                  <td>
                    <div className="attendance-actions">
                      <button
                        onClick={() => handleCheckIn(employee.id)}
                        title="Check in"
                      >
                        <LogIn size={15} />
                      </button>

                      <button
                        onClick={() => handleCheckOut(employee.id)}
                        title="Check out"
                        disabled={!employee.checkIn || !!employee.checkOut}
                      >
                        <LogOut size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredEmployees.length === 0 && (
                <tr>
                  <td colSpan="7" className="attendance-empty">
                    No attendance records found for this date.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="attendance-note">
        <Clock size={17} />
        <p>
          Select a date to view its records. Use the status dropdown to mark
          attendance and the time buttons to record check-in and check-out.
        </p>
      </div>
    </div>
  );
}

export default Attendance;
