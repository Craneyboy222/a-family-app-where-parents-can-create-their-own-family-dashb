import React from 'react';

interface TableProps {
  columns: { header: string; accessor: string }[];
  data: any[];
}

const Table: React.FC<TableProps> = ({ columns, data }) => (
  <div className="overflow-x-auto">
    <table className="min-w-full bg-white">
      <thead>
        <tr>
          {columns.map(column => (
            <th key={column.accessor} className="text-left py-3 px-4 uppercase font-semibold text-sm">{column.header}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, rowIndex) => (
          <tr key={rowIndex} className="text-gray-700">
            {columns.map(column => (
              <td key={column.accessor} className="text-left py-3 px-4">{row[column.accessor]}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default Table;