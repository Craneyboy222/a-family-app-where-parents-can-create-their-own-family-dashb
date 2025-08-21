import React from 'react';
import TimePicker from 'react-time-picker';

interface TimePickerProps {
  value: string;
  onChange: (time: string) => void;
}

const CustomTimePicker: React.FC<TimePickerProps> = ({ value, onChange }) => {
  return (
    <TimePicker
      onChange={onChange}
      value={value}
      className="p-2 border rounded"
      aria-label="select time"
    />
  );
};

export default CustomTimePicker;
