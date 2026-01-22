import { Children, createContext, useEffect, useState } from 'react';

export const TableContext = createContext();


const TableContextProvider = ({ children }) => {
    const [tableData, setTableData] = useState([]);
}