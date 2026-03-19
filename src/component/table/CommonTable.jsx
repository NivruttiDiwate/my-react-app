import React from "react";
import { Table } from "reactstrap";

const CommonTable = ({ columns, data }) => {
  return (
    <Table bordered className="mt-5">
      <thead>
        <tr>
          <th>#</th>
          {columns.map((col, index) => (
            <th key={index}>{col.label}</th>
          ))}
        </tr>
      </thead>

      <tbody>
        {data && data.length > 0 ? (
          data.map((row, rowIndex) => (
            <tr key={rowIndex}>
              <td>{rowIndex + 1}</td>

              {columns.map((col, colIndex) => (
                <td key={colIndex}>
                  {col.render
                    ? col.render(row, rowIndex)
                    : row[col.key]}
                </td>
              ))}
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan={columns.length + 1} className="text-center">
              No Data Found
            </td>
          </tr>
        )}
      </tbody>
    </Table>
  );
};

export default CommonTable;