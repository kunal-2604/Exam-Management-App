import React, { useState, useEffect, useCallback } from 'react';
import { api } from '../services/api';
import Snackbar from './Snackbar';
import ConfirmDialog from './ConfirmDialog';

/* ─── Styles ─────────────────────────────────────────────────────────────── */
const COL_H = 'calc(100vh - 136px)';

const S = {
  root: {
    fontFamily: "'DM Sans', 'Inter', sans-serif",
    display: 'flex',
    gap: '14px',
    alignItems: 'flex-start',
    padding: '4px 0',
  },

  /* Shared column shell */
  col: {
    display: 'flex',
    flexDirection: 'column',
    background: '#fff',
    border: '1px solid #E2E5EC',
    borderRadius: '12px',
    boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
    overflow: 'hidden',
    height: COL_H,
    position: 'sticky',
    top: '16px',
    flexShrink: 0,
  },

  /* Col widths */
  colStudents: { width: '260px' },
  colClassrooms: { width: '280px' },
  colSeat: {
    flex: 1,
    minWidth: 0,
    width: 0, // flex will expand it
    flexShrink: 1,
    flexGrow: 1,
  },

  /* Scrollable body inside each col */
  colBody: {
    overflowY: 'auto',
    flex: 1,
    padding: '8px',
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  colBodyPad: {
    overflowY: 'auto',
    flex: 1,
    padding: '12px 14px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },

  /* ── Sticky sidebar ── */
  sidebar: {
    width: '260px',
    minWidth: '260px',
    display: 'flex',
    flexDirection: 'column',
    background: '#fff',
    border: '1px solid #E2E5EC',
    borderRadius: '12px',
    boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
    overflow: 'hidden',
    height: COL_H,
    position: 'sticky',
    top: '16px',
    flexShrink: 0,
  },
  sidebarHeader: {
    padding: '14px 16px',
    borderBottom: '1px solid #E2E5EC',
    background: '#F8FAFF',
  },
  sidebarTitle: {
    fontSize: '13px',
    fontWeight: '600',
    color: '#111827',
    marginBottom: '10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#1A56DB',
    color: '#fff',
    borderRadius: '12px',
    padding: '1px 8px',
    fontSize: '11px',
    fontWeight: '600',
    minWidth: '22px',
  },
  controls: {
    display: 'flex',
    gap: '6px',
    alignItems: 'center',
  },
  controlBtn: {
    flex: '1',
    padding: '6px 10px',
    fontSize: '12px',
    fontWeight: '500',
    background: '#EFF6FF',
    color: '#1A56DB',
    border: '1px solid #BFDBFE',
    borderRadius: '6px',
    cursor: 'pointer',
    whiteSpace: 'nowrap',
  },
  rangeInput: {
    width: '56px',
    padding: '6px 8px',
    fontSize: '12px',
    border: '1px solid #E2E5EC',
    borderRadius: '6px',
    outline: 'none',
    fontFamily: 'inherit',
  },
  studentsList: {
    overflowY: 'auto',
    flex: 1,
    padding: '8px',
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  studentItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '9px 12px',
    borderRadius: '8px',
    border: '1.5px solid #E2E5EC',
    background: '#fff',
    cursor: 'pointer',
    transition: 'background 0.12s, border-color 0.12s, box-shadow 0.12s',
    userSelect: 'none',
  },
  studentItemSelected: {
    background: '#EFF6FF',
    borderColor: '#3B82F6',
    boxShadow: '0 0 0 2px rgba(59,130,246,0.12)',
  },
  studentInfo: { flex: 1, minWidth: 0 },
  studentName: {
    fontSize: '13px',
    fontWeight: '500',
    color: '#111827',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    display: 'block',
  },
  studentRoll: { fontSize: '11px', color: '#6B7280', display: 'block' },
  deptTag: {
    fontSize: '10px',
    fontWeight: '500',
    background: '#F3F4F6',
    color: '#374151',
    borderRadius: '4px',
    padding: '2px 6px',
    whiteSpace: 'nowrap',
    flexShrink: 0,
  },
  emptyState: {
    textAlign: 'center',
    padding: '32px 16px',
    color: '#9CA3AF',
    fontSize: '13px',
  },
  searchInput: {
    width: '100%',
    padding: '8px 12px',
    fontSize: '13px',
    border: '1px solid #E2E5EC',
    borderRadius: '6px',
    outline: 'none',
    fontFamily: 'inherit',
    marginBottom: '8px',
    color: '#111827',
    background: '#fff',
    boxSizing: 'border-box',
  },

  /* ── Classroom column ── */
  mainArea: {
    width: '280px',
    minWidth: '280px',
    display: 'flex',
    flexDirection: 'column',
    background: '#fff',
    border: '1px solid #E2E5EC',
    borderRadius: '12px',
    boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
    overflow: 'hidden',
    height: COL_H,
    position: 'sticky',
    top: '16px',
    flexShrink: 0,
  },
  mainHeader: {
    fontSize: '13px',
    fontWeight: '600',
    color: '#374151',
    marginBottom: '12px',
    paddingLeft: '2px',
  },

  /* ── Classroom list ── */
  classroomList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  classroomRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px 16px',
    background: '#fff',
    border: '1px solid #E2E5EC',
    borderRadius: '10px',
    cursor: 'pointer',
    transition: 'border-color 0.15s, box-shadow 0.15s',
    boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
  },
  classroomRowActive: {
    borderColor: '#1A56DB',
    boxShadow: '0 0 0 3px rgba(26,86,219,0.1)',
    background: '#F8FAFF',
  },
  classroomRowName: {
    flex: 1,
    fontSize: '14px',
    fontWeight: '600',
    color: '#111827',
  },
  classroomRowDept: {
    fontSize: '12px',
    color: '#6B7280',
    background: '#F3F4F6',
    border: '1px solid #E2E5EC',
    borderRadius: '4px',
    padding: '2px 8px',
  },
  classroomRowCapacity: {
    fontSize: '12px',
    fontWeight: '600',
    color: '#1A56DB',
    background: '#EFF6FF',
    border: '1px solid #BFDBFE',
    borderRadius: '6px',
    padding: '3px 10px',
    minWidth: '70px',
    textAlign: 'center',
  },
  classroomRowStatus: {
    width: '10px',
    height: '10px',
    borderRadius: '50%',
    background: '#D1D5DB',
    flexShrink: 0,
  },
  classroomRowStatusValid: { background: '#10B981' },

  /* ── Seat column (3rd col) ── */
  seatCol: {
    flex: 1,
    minWidth: 0,
    display: 'flex',
    flexDirection: 'column',
    background: '#fff',
    border: '1px solid #E2E5EC',
    borderRadius: '12px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
    overflow: 'hidden',
    height: COL_H,
    position: 'sticky',
    top: '16px',
  },

  /* ── Seat panel (RedBus style) ── */
  seatPanel: {
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
    overflow: 'hidden',
  },
  seatPanelHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '14px 18px',
    borderBottom: '1px solid #E2E5EC',
    background: '#F8FAFF',
  },
  seatPanelTitle: {
    fontSize: '15px',
    fontWeight: '700',
    color: '#111827',
  },
  seatPanelMeta: {
    fontSize: '12px',
    color: '#6B7280',
    marginTop: '2px',
  },
  seatPanelCapBadge: {
    fontSize: '13px',
    fontWeight: '700',
    color: '#1A56DB',
    background: '#EFF6FF',
    border: '1px solid #BFDBFE',
    borderRadius: '8px',
    padding: '5px 14px',
  },

  /* Legend */
  legend: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    padding: '12px 18px',
    borderBottom: '1px solid #F3F4F6',
    background: '#FAFAFA',
  },
  legendItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '12px',
    color: '#6B7280',
  },
  legendSwatch: {
    width: '22px',
    height: '22px',
    borderRadius: '5px',
    border: '1.5px solid transparent',
  },

  /* RedBus-style seat grid wrapper */
  seatBusWrapper: {
    padding: '16px 20px 20px',
    overflowY: 'auto',
    overflowX: 'auto',
    flex: 1,
  },

  /* The "bus" container with steering wheel */
  busBody: {
    display: 'inline-block',
    background: '#F8FAFF',
    border: '2px solid #D1D5DB',
    borderRadius: '16px',
    padding: '16px',
    position: 'relative',
    minWidth: '320px',
  },
  busTop: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '16px',
    paddingBottom: '12px',
    borderBottom: '2px dashed #E2E5EC',
  },
  busLabel: {
    fontSize: '11px',
    fontWeight: '700',
    color: '#9CA3AF',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
  },
  steeringWheel: {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    border: '3px solid #374151',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#fff',
    color: '#374151',
    fontSize: '16px',
    flexShrink: 0,
  },

  /* Row of seats */
  seatRow: {
    display: 'flex',
    gap: '8px',
    marginBottom: '8px',
    alignItems: 'center',
  },
  seatRowLabel: {
    width: '22px',
    fontSize: '10px',
    fontWeight: '600',
    color: '#9CA3AF',
    textAlign: 'center',
    flexShrink: 0,
  },
  seatAisle: {
    width: '20px',
    flexShrink: 0,
  },

  /* Individual seat */
  seat: {
    width: '64px',
    height: '64px',
    borderRadius: '10px',
    border: '2px solid #E5E7EB',
    background: '#fff',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    transition: 'all 0.15s',
    position: 'relative',
    flexShrink: 0,
    userSelect: 'none',
    boxShadow: '0 2px 4px rgba(0,0,0,0.06)',
  },
  seatAvailable: {
    background: '#fff',
    borderColor: '#D1FAE5',
    cursor: 'pointer',
  },
  seatAvailableHover: {
    background: '#ECFDF5',
    borderColor: '#10B981',
    boxShadow: '0 4px 12px rgba(16,185,129,0.18)',
    transform: 'translateY(-2px)',
  },
  seatSelected: {
    background: '#EFF6FF',
    borderColor: '#3B82F6',
    boxShadow: '0 4px 12px rgba(59,130,246,0.2)',
  },
  seatOccupied: {
    background: '#1A56DB',
    borderColor: '#1A56DB',
    cursor: 'pointer',
    boxShadow: '0 2px 8px rgba(26,86,219,0.25)',
  },
  seatNumber: {
    fontSize: '10px',
    fontWeight: '700',
    color: '#9CA3AF',
    position: 'absolute',
    top: '4px',
    right: '6px',
  },
  seatNumberOccupied: { color: 'rgba(255,255,255,0.6)' },
  seatStudentName: {
    fontSize: '10px',
    fontWeight: '600',
    color: '#1D4ED8',
    textAlign: 'center',
    lineHeight: 1.2,
    padding: '0 4px',
    maxWidth: '60px',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  seatStudentNameOccupied: { color: '#fff' },
  seatStudentRoll: {
    fontSize: '9px',
    color: '#93C5FD',
    marginTop: '1px',
  },
  seatEmptyIcon: {
    fontSize: '18px',
    marginBottom: '2px',
    color: '#D1FAE5',
  },
  seatEmptyLabel: {
    fontSize: '10px',
    color: '#9CA3AF',
  },
  seatReadyIcon: {
    fontSize: '16px',
    color: '#10B981',
  },

  /* Supervisors section */
  supSection: {
    padding: '14px 18px',
    borderTop: '1px solid #F3F4F6',
  },
  supLabel: {
    fontSize: '11px',
    fontWeight: '700',
    color: '#6B7280',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    marginBottom: '10px',
  },
  supSelects: { display: 'flex', gap: '10px', flexWrap: 'wrap' },
  supSelect: {
    flex: '1',
    minWidth: '180px',
    padding: '8px 12px',
    fontSize: '13px',
    border: '1px solid #E2E5EC',
    borderRadius: '8px',
    outline: 'none',
    fontFamily: 'inherit',
    color: '#111827',
    background: '#fff',
  },
  supBadges: { display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '8px' },
  supBadge: {
    fontSize: '11px',
    fontWeight: '500',
    background: '#ECFDF5',
    color: '#065F46',
    border: '1px solid #A7F3D0',
    borderRadius: '5px',
    padding: '3px 10px',
  },

  validStrip: {
    display: 'flex',
    gap: '12px',
    padding: '10px 18px',
    background: '#ECFDF5',
    borderTop: '1px solid #A7F3D0',
    fontSize: '12px',
    color: '#065F46',
    fontWeight: '600',
  },
  invalidStrip: {
    display: 'flex',
    gap: '12px',
    padding: '10px 18px',
    background: '#FEF2F2',
    borderTop: '1px solid #FECACA',
    fontSize: '12px',
    color: '#991B1B',
    fontWeight: '600',
  },

  actionBar: {
    padding: '12px 16px',
    borderTop: '1px solid #F3F4F6',
    display: 'flex',
    justifyContent: 'flex-end',
    background: '#FAFAFA',
    flexShrink: 0,
  },
  finalizeBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    padding: '11px 28px',
    background: '#1A56DB',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    fontFamily: 'inherit',
    transition: 'background 0.15s',
  },
  finalizeBtnDisabled: { background: '#D1D5DB', cursor: 'not-allowed' },

  selectedHint: {
    fontSize: '12px',
    color: '#1A56DB',
    fontWeight: '500',
    marginTop: '8px',
    background: '#EFF6FF',
    border: '1px solid #BFDBFE',
    borderRadius: '6px',
    padding: '6px 10px',
  },
  tooltip: {
    position: 'absolute',
    bottom: 'calc(100% + 8px)',
    left: '50%',
    transform: 'translateX(-50%)',
    background: '#111827',
    color: '#fff',
    fontSize: '11px',
    padding: '6px 10px',
    borderRadius: '6px',
    whiteSpace: 'nowrap',
    zIndex: 100,
    pointerEvents: 'none',
    boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
  },
  tooltipArrow: {
    position: 'absolute',
    top: '100%',
    left: '50%',
    transform: 'translateX(-50%)',
    width: 0,
    height: 0,
    borderLeft: '5px solid transparent',
    borderRight: '5px solid transparent',
    borderTop: '5px solid #111827',
  },
};

/* ─── SeatCell component ──────────────────────────────────────────────────── */
function SeatCell({ seat, onSeatClick, hasSelectedStudents }) {
  const [hovered, setHovered] = useState(false);
  const isOccupied = !!seat.student_id;
  const firstName = seat.student_name?.split(' ')[0] || '';

  let seatStyle = { ...S.seat };
  if (isOccupied) {
    seatStyle = { ...seatStyle, ...S.seatOccupied };
  } else if (hovered && hasSelectedStudents) {
    seatStyle = { ...seatStyle, ...S.seatAvailable, ...S.seatAvailableHover };
  } else {
    seatStyle = { ...seatStyle, ...S.seatAvailable };
  }

  return (
    <div
      style={seatStyle}
      onClick={() => onSeatClick(seat)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      title={isOccupied ? `${seat.student_name} (${seat.student_roll}) — click to remove` : hasSelectedStudents ? 'Click to assign' : 'Select a student first'}
    >
      <span style={{ ...S.seatNumber, ...(isOccupied ? S.seatNumberOccupied : {}) }}>
        {seat.seat_number}
      </span>
      {isOccupied ? (
        <>
          <span style={{ ...S.seatStudentName, ...S.seatStudentNameOccupied }}>{firstName}</span>
          <span style={S.seatStudentRoll}>{seat.student_roll?.split('/').pop() || seat.student_roll}</span>
        </>
      ) : (
        <>
          {hovered && hasSelectedStudents
            ? <span style={{ fontSize: '20px' }}>+</span>
            : <span style={S.seatEmptyIcon}>⬜</span>
          }
          <span style={S.seatEmptyLabel}>{hovered && hasSelectedStudents ? 'Assign' : 'Empty'}</span>
        </>
      )}
    </div>
  );
}

/* ─── RedBus-style Seat Grid ─────────────────────────────────────────────── */
function BusSeatGrid({ classroom, seating, onSeatClick, hasSelectedStudents }) {
  if (!classroom) return null;

  const capacity = classroom.capacity || 0;
  // RedBus layout: 2 seats | aisle | 2 seats per row (4 cols), like a bus
  const COLS_LEFT = 2;
  const COLS_RIGHT = 2;
  const COLS_PER_ROW = COLS_LEFT + COLS_RIGHT;
  const numRows = Math.ceil(capacity / COLS_PER_ROW);

  // Build seat map from seating data
  const seatMap = new Map();
  (seating?.seat_grid || []).forEach(s => {
    seatMap.set(s.seat_number, s);
  });

  // Also map by student_id for occupied check
  const studentSeats = new Map();
  if (seating?.seat_grid) {
    seating.seat_grid.forEach(s => {
      if (s.student_id) studentSeats.set(s.student_id, s.seat_number);
    });
  }

  // Build seats array: seat numbers 1..capacity
  const seats = [];
  for (let n = 1; n <= capacity; n++) {
    const existing = seatMap.get(n);
    const rowIdx = Math.ceil(n / COLS_PER_ROW) - 1;
    const posInRow = ((n - 1) % COLS_PER_ROW);
    seats.push(existing || {
      seat_number: n,
      row: rowIdx,
      column: posInRow,
      student_id: '',
      student_name: '',
      student_roll: '',
    });
  }

  // Chunk into rows
  const rows = [];
  for (let r = 0; r < numRows; r++) {
    rows.push(seats.slice(r * COLS_PER_ROW, r * COLS_PER_ROW + COLS_PER_ROW));
  }

  const occupiedCount = seats.filter(s => s.student_id).length;

  return (
    <div style={S.seatBusWrapper}>
      <div style={S.busBody}>
        {/* Bus top bar */}
        <div style={S.busTop}>
          <span style={S.busLabel}>🚌 Classroom Layout</span>
          <div style={S.steeringWheel}>🎓</div>
          <span style={{ ...S.busLabel, textAlign: 'right' }}>
            {occupiedCount}/{capacity} filled
          </span>
        </div>

        {/* Column headers */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '8px', alignItems: 'center' }}>
          <div style={S.seatRowLabel} />
          {['A', 'B'].map(l => (
            <div key={l} style={{ width: '64px', textAlign: 'center', fontSize: '11px', fontWeight: '700', color: '#9CA3AF' }}>{l}</div>
          ))}
          <div style={S.seatAisle} />
          {['C', 'D'].map(l => (
            <div key={l} style={{ width: '64px', textAlign: 'center', fontSize: '11px', fontWeight: '700', color: '#9CA3AF' }}>{l}</div>
          ))}
        </div>

        {/* Seat rows */}
        {rows.map((rowSeats, rowIdx) => {
          const left = rowSeats.slice(0, COLS_LEFT);
          const right = rowSeats.slice(COLS_LEFT, COLS_LEFT + COLS_RIGHT);
          return (
            <div key={rowIdx} style={S.seatRow}>
              <div style={S.seatRowLabel}>{rowIdx + 1}</div>
              {left.map(seat => (
                <SeatCell
                  key={seat.seat_number}
                  seat={seat}
                  onSeatClick={onSeatClick}
                  hasSelectedStudents={hasSelectedStudents}
                />
              ))}
              <div style={S.seatAisle} />
              {right.map(seat => (
                <SeatCell
                  key={seat.seat_number}
                  seat={seat}
                  onSeatClick={onSeatClick}
                  hasSelectedStudents={hasSelectedStudents}
                />
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ─── Main Component ─────────────────────────────────────────────────────── */
function ManualGridAssignment({ mainDept, seatingDept, subject, onComplete }) {
  const [classrooms, setClassrooms] = useState([]);
  const [selectedClassroomId, setSelectedClassroomId] = useState(null);
  const [students, setStudents] = useState([]);
  const [teachers, setTeachers] = useState([]);

  // localAssignments: { [classroomId]: { seat_grid: [...], supervisors: [id,id], supervisors_detail: [...] } }
  // This is pure local state — nothing is sent to the server until Finalize.
  const [localAssignments, setLocalAssignments] = useState({});

  const [selectedStudentsMap, setSelectedStudentsMap] = useState({});
  const [snackbar, setSnackbar] = useState({ open: false, message: '', type: 'success' });
  const [loading, setLoading] = useState(false);
  const [rangeCount, setRangeCount] = useState('');
  const [searchStudent, setSearchStudent] = useState('');
  const [searchClassroom, setSearchClassroom] = useState('');
  const [confirmState, setConfirmState] = useState({ open: false, title: '', message: '', onConfirm: null, onCancel: null });

  const closeConfirm = () => setConfirmState({ open: false, title: '', message: '', onConfirm: null, onCancel: null });

  // Derive all assigned student IDs from local state
  const assignedIds = React.useMemo(() => {
    const ids = new Set();
    Object.values(localAssignments).forEach(a => {
      (a?.seat_grid || []).forEach(s => { if (s.student_id) ids.add(s.student_id); });
    });
    return ids;
  }, [localAssignments]);

  const unassignedStudentsSorted = () =>
    students
      .filter(s => s.department === mainDept && !assignedIds.has(s.id))
      .sort((a, b) => a.roll_number.localeCompare(b.roll_number));

  // ── Load initial data (read-only, populate local state) ──────────────────
  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [classroomsData, studentsResp, teachersResp, seatingData] = await Promise.all([
        api.getAvailableClassrooms(seatingDept, subject),
        api.getStudents(200, 0),
        api.getTeachers(200, 0),
        api.getSeating(),
      ]);

      setClassrooms(classroomsData);
      setSelectedClassroomId(classroomsData[0]?.id || null);

      const studentsArr = studentsResp.results || (Array.isArray(studentsResp) ? studentsResp : []);
      const teachersArr = teachersResp.results || (Array.isArray(teachersResp) ? teachersResp : []);
      setStudents(studentsArr.filter(s => s.department === mainDept));
      setTeachers(teachersArr.filter(t => t.department === seatingDept));

      // Hydrate local assignments from any existing seating data
      const relevantSeatings = seatingData.filter(s => s.subject === subject && s.classroom_dept === seatingDept);
      const initLocal = {};
      classroomsData.forEach(cr => {
        const existing = relevantSeatings.find(s => s.classroom === cr.id);
        initLocal[cr.id] = existing
          ? {
              _existingId: existing.id, // keep existing record ID for update on finalize
              seat_grid: existing.seat_grid || [],
              supervisors: existing.supervisors || [],
              supervisors_detail: existing.supervisors_detail || [],
            }
          : { seat_grid: [], supervisors: [], supervisors_detail: [] };
      });
      setLocalAssignments(initLocal);
    } catch (error) {
      showSnackbar(error.error || 'Failed to load data', 'error');
    }
    setLoading(false);
  }, [subject, mainDept, seatingDept]);

  useEffect(() => { loadData(); }, [loadData]);

  const showSnackbar = (message, type = 'success') => {
    setSnackbar({ open: true, message, type });
    setTimeout(() => setSnackbar({ open: false, message: '', type: 'success' }), 3000);
  };

  // ── Local seat assignment (no API) ────────────────────────────────────────
  const assignStudentToSeat = (classroomId, studentId, seat) => {
    const student = students.find(s => s.id === studentId);
    if (!student) return;
    setLocalAssignments(prev => {
      const cr = { ...(prev[classroomId] || { seat_grid: [], supervisors: [], supervisors_detail: [] }) };
      const grid = cr.seat_grid.filter(s => s.seat_number !== seat.seat_number); // remove any existing occupant
      grid.push({
        seat_number: seat.seat_number,
        row: seat.row,
        column: seat.column,
        student_id: student.id,
        student_name: student.name,
        student_roll: student.roll_number,
      });
      return { ...prev, [classroomId]: { ...cr, seat_grid: grid } };
    });
  };

  // ── Local seat removal (no API) ───────────────────────────────────────────
  const removeStudentFromSeat = (classroomId, seatNumber) => {
    setLocalAssignments(prev => {
      const cr = { ...(prev[classroomId] || { seat_grid: [], supervisors: [], supervisors_detail: [] }) };
      return {
        ...prev,
        [classroomId]: { ...cr, seat_grid: cr.seat_grid.filter(s => s.seat_number !== seatNumber) },
      };
    });
  };

  // ── Click a seat: remove if occupied, assign if student selected ──────────
  const handleSeatClick = (seat) => {
    if (!selectedClassroomId) return;

    if (seat.student_id) {
      removeStudentFromSeat(selectedClassroomId, seat.seat_number);
      showSnackbar('Student removed from seat', 'success');
      return;
    }

    const selectedIds = Object.keys(selectedStudentsMap);
    if (selectedIds.length === 0) {
      showSnackbar('Select a student from the sidebar first', 'warning');
      return;
    }

    const studentId = selectedIds[0];
    const classroom = classrooms.find(c => c.id === selectedClassroomId);

    const doAssign = () => {
      assignStudentToSeat(selectedClassroomId, studentId, seat);
      setSelectedStudentsMap(prev => { const n = { ...prev }; delete n[studentId]; return n; });
      showSnackbar(`Assigned to Seat ${seat.seat_number}`, 'success');
    };

    if (seatingDept && classroom?.department && String(classroom.department) !== String(seatingDept)) {
      setConfirmState({
        open: true,
        title: 'Department Mismatch',
        message: `Classroom "${classroom.room_number}" doesn't match the seating department. Assign anyway?`,
        onConfirm: () => { closeConfirm(); doAssign(); },
        onCancel: () => { closeConfirm(); showSnackbar('Assignment cancelled', 'warning'); },
      });
      return;
    }
    doAssign();
  };

  // ── Auto-assign N students to next free seats (instant, local only) ───────
  const handleAutoAssign = (studentIds) => {
    if (!selectedClassroomId) return showSnackbar('Select a classroom first', 'warning');
    if (studentIds.length === 0) return;

    const classroom = classrooms.find(c => c.id === selectedClassroomId);
    if (!classroom) return;

    const capacity = classroom.capacity || 0;
    const existing = localAssignments[selectedClassroomId] || { seat_grid: [], supervisors: [], supervisors_detail: [] };
    const occupiedNums = new Set(existing.seat_grid.filter(s => s.student_id).map(s => s.seat_number));

    const freeSeats = [];
    for (let n = 1; n <= capacity && freeSeats.length < studentIds.length; n++) {
      if (!occupiedNums.has(n)) freeSeats.push(n);
    }

    if (freeSeats.length === 0) return showSnackbar(`No free seats in ${classroom.room_number}`, 'warning');

    const toAssign = studentIds.slice(0, freeSeats.length);
    const skipped = studentIds.length - toAssign.length;
    const COLS_PER_ROW = 4;

    // Build updated grid locally in one shot
    const newEntries = toAssign.map((studentId, i) => {
      const seatNum = freeSeats[i];
      const idx = seatNum - 1;
      const numRows = Math.ceil(capacity / COLS_PER_ROW);
      const row = idx % numRows;
      const column = Math.floor(idx / numRows);
      const student = students.find(s => s.id === studentId);
      return {
        seat_number: seatNum,
        row,
        column,
        student_id: studentId,
        student_name: student?.name || '',
        student_roll: student?.roll_number || '',
      };
    });

    setLocalAssignments(prev => {
      const cr = prev[selectedClassroomId] || { seat_grid: [], supervisors: [], supervisors_detail: [] };
      const newSeatNums = new Set(newEntries.map(e => e.seat_number));
      const retained = cr.seat_grid.filter(s => !newSeatNums.has(s.seat_number));
      return { ...prev, [selectedClassroomId]: { ...cr, seat_grid: [...retained, ...newEntries] } };
    });

    setSelectedStudentsMap({});
    const msg = skipped > 0
      ? `Assigned ${toAssign.length} students. ${skipped} skipped (classroom full).`
      : `Assigned ${toAssign.length} students to ${classroom.room_number}`;
    showSnackbar(msg, 'success');
  };

  // ── Supervisor selection (local only) ─────────────────────────────────────
  const handleSupervisorChange = (classroomId, index, newId) => {
    // Check duplicate across other classrooms
    const usedElsewhere = new Set();
    Object.entries(localAssignments).forEach(([crId, a]) => {
      if (crId !== classroomId) (a?.supervisors || []).forEach(id => { if (id) usedElsewhere.add(id); });
    });
    if (newId && usedElsewhere.has(newId)) {
      const name = teachers.find(t => t.id === newId)?.name || newId;
      return showSnackbar(`${name} is already assigned to another classroom`, 'error');
    }

    setLocalAssignments(prev => {
      const cr = { ...(prev[classroomId] || { seat_grid: [], supervisors: [], supervisors_detail: [] }) };
      const sups = [...(cr.supervisors || ['', ''])];
      sups[index] = newId;
      const supDetail = sups
        .map(id => teachers.find(t => t.id === id))
        .filter(Boolean);
      return { ...prev, [classroomId]: { ...cr, supervisors: sups, supervisors_detail: supDetail } };
    });
  };

  // ── Finalize: one API call per classroom ──────────────────────────────────
  const handleFinalizeAll = async () => {
    const entries = Object.entries(localAssignments).filter(([, a]) => a?.seat_grid?.length > 0 || a?.supervisors?.filter(Boolean).length > 0);

    if (entries.length === 0) return showSnackbar('Nothing to save yet', 'error');

    const errors = [];
    entries.forEach(([crId, a]) => {
      const cr = classrooms.find(c => c.id === crId);
      const label = cr?.room_number || crId;
      if (!a.supervisors || a.supervisors.filter(Boolean).length !== 2) errors.push(`${label}: 2 supervisors required`);
      if (!a.seat_grid || a.seat_grid.length === 0) errors.push(`${label}: No students assigned`);
    });
    if (errors.length > 0) return showSnackbar(errors.join(' · '), 'error');

    setLoading(true);
    try {
      for (const [classroomId, a] of entries) {
        const supervisorIds = a.supervisors.filter(Boolean);
        const studentIds = a.seat_grid.map(s => s.student_id).filter(Boolean);

        // Step 1: assign students + seat grid
        await api.assignStudent({
          studentIds,
          classroomId,
          subjectId: subject,
          seatingDept,
          seat_grid: a.seat_grid,
        });

        // Step 2: assign supervisors
        await api.assignSupervisors(classroomId, subject, supervisorIds);

        // Step 3: finalize if existing record
        if (a._existingId) {
          await api.finalizeAssignment(a._existingId);
        }
      }
      showSnackbar('All assignments saved successfully!', 'success');
      onComplete && onComplete();
    } catch (error) {
      console.error('Finalize error:', error);
      const msg = error?.error || error?.message || error?.detail || JSON.stringify(error) || 'Failed to save assignments';
      showSnackbar(msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  const toggleStudentSelection = id => {
    setSelectedStudentsMap(prev => {
      const copy = { ...prev };
      if (copy[id]) delete copy[id]; else copy[id] = true;
      return copy;
    });
  };

  const allUnassigned = unassignedStudentsSorted();
  const unassignedStudents = allUnassigned.filter(s =>
    s.name.toLowerCase().includes(searchStudent.toLowerCase()) ||
    s.roll_number.toLowerCase().includes(searchStudent.toLowerCase())
  );
  const filteredClassrooms = classrooms.filter(c =>
    c.room_number.toLowerCase().includes(searchClassroom.toLowerCase())
  );
  const selectedCount = Object.keys(selectedStudentsMap).length;

  const selectedClassroom = classrooms.find(c => c.id === selectedClassroomId);
  const selectedSeating = localAssignments[selectedClassroomId];
  const isSelectedValid =
    selectedSeating?.supervisors?.filter(Boolean).length === 2 &&
    selectedSeating?.seat_grid?.length > 0;

  // supervisor dropdown state
  const supervisorUsedElsewhere = new Set();
  Object.entries(localAssignments).forEach(([crId, a]) => {
    if (crId !== selectedClassroomId) (a?.supervisors || []).forEach(id => { if (id) supervisorUsedElsewhere.add(id); });
  });
  const selectedSupervisions = localAssignments[selectedClassroomId]?.supervisors || ['', ''];

  return (
    <div style={S.root}>

      {/* ── COL 1: Unassigned Students ── */}
      <div style={S.sidebar}>
        <div style={S.sidebarHeader}>
          <div style={S.sidebarTitle}>
            <span>Students</span>
            <span style={S.badge}>{allUnassigned.length}</span>
          </div>
          <input
            type="text"
            placeholder="Search by name or roll..."
            value={searchStudent}
            onChange={e => setSearchStudent(e.target.value)}
            style={S.searchInput}
          />
          <div style={S.controls}>
            <button
              style={S.controlBtn}
              onClick={() => {
                const ids = unassignedStudents.map(s => s.id);
                const map = {};
                ids.forEach(id => { map[id] = true; });
                setSelectedStudentsMap(map);
                handleAutoAssign(ids);
              }}
            >Assign All</button>
            <input
              type="number"
              min="1"
              max={unassignedStudents.length}
              placeholder="N"
              value={rangeCount}
              onChange={e => setRangeCount(e.target.value)}
              style={S.rangeInput}
            />
            <button
              style={S.controlBtn}
              onClick={() => {
                const n = parseInt(rangeCount, 10) || 0;
                const ids = unassignedStudents.slice(0, n).map(s => s.id);
                const map = {};
                ids.forEach(id => { map[id] = true; });
                setSelectedStudentsMap(map);
                handleAutoAssign(ids);
              }}
            >Assign {rangeCount || 'N'}</button>
          </div>
          {selectedCount > 0 && (
            <div style={S.selectedHint}>
              {selectedCount} selected — click a seat to assign →
            </div>
          )}
        </div>

        <div style={S.studentsList}>
          {unassignedStudents.length === 0 ? (
            <div style={S.emptyState}>
              <div style={{ fontSize: '28px', marginBottom: '6px' }}>✅</div>
              All students assigned
            </div>
          ) : (
            unassignedStudents.map(student => {
              const isSelected = !!selectedStudentsMap[student.id];
              return (
                <div
                  key={student.id}
                  style={{ ...S.studentItem, ...(isSelected ? S.studentItemSelected : {}) }}
                  onClick={() => toggleStudentSelection(student.id)}
                >
                  <div style={S.studentInfo}>
                    <span style={S.studentName}>{student.name}</span>
                    <span style={S.studentRoll}>{student.roll_number}</span>
                  </div>
                  <span style={S.deptTag}>{student.department_name}</span>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* ── COL 2: Classroom List ── */}
      <div style={S.mainArea}>
        <div style={{ padding: '14px 14px 10px', borderBottom: '1px solid #E2E5EC', background: '#F8FAFF', flexShrink: 0 }}>
          <div style={S.mainHeader}>Classrooms ({filteredClassrooms.length})</div>
          <input
            type="text"
            placeholder="Search room number..."
            value={searchClassroom}
            onChange={e => setSearchClassroom(e.target.value)}
            style={{ ...S.searchInput, marginBottom: 0 }}
          />
        </div>

        <div style={{ ...S.colBody }}>
          {filteredClassrooms.map(classroom => {
            const a = localAssignments[classroom.id];
            const isValid = a?.supervisors?.filter(Boolean).length === 2 && a?.seat_grid?.length > 0;
            const filledCount = a?.seat_grid?.filter(s => s.student_id)?.length || 0;
            const isActive = selectedClassroomId === classroom.id;
            return (
              <div
                key={classroom.id}
                style={{ ...S.classroomRow, ...(isActive ? S.classroomRowActive : {}) }}
                onClick={() => setSelectedClassroomId(classroom.id)}
              >
                <div style={{ ...S.classroomRowStatus, ...(isValid ? S.classroomRowStatusValid : {}) }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={S.classroomRowName}>{classroom.room_number}</div>
                  <div style={{ fontSize: '11px', color: '#6B7280', marginTop: '1px' }}>{classroom.department_name}</div>
                </div>
                <span style={S.classroomRowCapacity}>{filledCount}/{classroom.capacity}</span>
                {isActive && <span style={{ fontSize: '13px', color: '#1A56DB' }}>▸</span>}
              </div>
            );
          })}
        </div>
      </div>

      {/* ── COL 3: Seat Grid ── */}
      <div style={S.seatCol}>
        {selectedClassroom ? (
          <div style={S.seatPanel}>
            {/* Header */}
            <div style={S.seatPanelHeader}>
              <div>
                <div style={S.seatPanelTitle}>{selectedClassroom.room_number}</div>
                <div style={S.seatPanelMeta}>{selectedClassroom.department_name} · Capacity {selectedClassroom.capacity}</div>
              </div>
              <span style={S.seatPanelCapBadge}>
                {selectedSeating?.seat_grid?.filter(s => s.student_id)?.length || 0} / {selectedClassroom.capacity} filled
              </span>
            </div>

            {/* Legend */}
            <div style={S.legend}>
              <div style={S.legendItem}>
                <div style={{ ...S.legendSwatch, background: '#fff', borderColor: '#D1FAE5' }} />
                <span>Available</span>
              </div>
              <div style={S.legendItem}>
                <div style={{ ...S.legendSwatch, background: '#1A56DB', borderColor: '#1A56DB' }} />
                <span>Occupied</span>
              </div>
              <div style={S.legendItem}>
                <div style={{ ...S.legendSwatch, background: '#ECFDF5', borderColor: '#10B981' }} />
                <span>Ready to assign</span>
              </div>
            </div>

            {/* RedBus seat grid — scrollable */}
            <BusSeatGrid
              classroom={selectedClassroom}
              seating={selectedSeating}
              onSeatClick={handleSeatClick}
              hasSelectedStudents={selectedCount > 0}
            />

            {/* Supervisors */}
            <div style={{ ...S.supSection, flexShrink: 0 }}>
              <div style={S.supLabel}>Supervisors</div>
              <div style={S.supSelects}>
                {[0, 1].map(index => (
                  <select
                    key={`sup-${selectedClassroomId}-${index}`}
                    value={selectedSupervisions[index] || ''}
                    style={S.supSelect}
                    onChange={e => handleSupervisorChange(selectedClassroomId, index, e.target.value)}
                  >
                    <option value="">— Supervisor {index + 1} —</option>
                    {teachers
                      .filter(t => !supervisorUsedElsewhere.has(t.id) || t.id === selectedSupervisions[index])
                      .map(t => (
                        <option key={t.id} value={t.id}>{t.name} ({t.department_name})</option>
                      ))}
                  </select>
                ))}
              </div>
              {selectedSeating?.supervisors_detail?.length === 2 && (
                <div style={S.supBadges}>
                  {selectedSeating.supervisors_detail.map(sup => (
                    <span key={sup.id} style={S.supBadge}>✓ {sup.name}</span>
                  ))}
                </div>
              )}
            </div>

            {/* Validation strip */}
            <div style={{ ...(isSelectedValid ? S.validStrip : S.invalidStrip), flexShrink: 0 }}>
              <span>{selectedSeating?.supervisors?.filter(Boolean).length === 2 ? '✓ Supervisors set' : '✗ Supervisors missing'}</span>
              <span>{selectedSeating?.seat_grid?.length > 0 ? `✓ ${selectedSeating.seat_grid.length} students` : '✗ No students yet'}</span>
            </div>
          </div>
        ) : (
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#9CA3AF', fontSize: '14px', flexDirection: 'column', gap: '8px' }}>
            <div style={{ fontSize: '40px' }}>🏫</div>
            <div>Select a classroom to view seats</div>
          </div>
        )}

        {/* Finalize — always at bottom of col 3 */}
        <div style={S.actionBar}>
          <button
            style={{ ...S.finalizeBtn, ...(loading ? S.finalizeBtnDisabled : {}) }}
            onClick={handleFinalizeAll}
            disabled={loading}
          >
            {loading ? 'Finalizing…' : '✓ Finalize All Assignments'}
          </button>
        </div>
      </div>

      <Snackbar
        open={snackbar.open}
        message={snackbar.message}
        type={snackbar.type}
        onClose={() => setSnackbar({ open: false, message: '', type: 'success' })}
      />
      <ConfirmDialog
        open={confirmState.open}
        title={confirmState.title}
        message={confirmState.message}
        confirmLabel="Assign Anyway"
        onConfirm={confirmState.onConfirm}
        onCancel={confirmState.onCancel || closeConfirm}
      />
    </div>
  );
}

export default ManualGridAssignment;
