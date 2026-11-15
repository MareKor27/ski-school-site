import { useEffect, useState } from "react";
import { AuditLog } from "../../api/type/auditLog.dto";
import { readAudits } from "../../api/AdminAditApi";
import { FilterReservation } from "../../api/type/reservation.dto";
import { useForm } from "react-hook-form";

export const useAudit = () => {
  const [audits, setAudits] = useState<AuditLog[]>([]);
  const [paginationRows, setPaginationRows] = useState<number>(10);
  const [paginationPage, setPaginationPage] = useState<number>(1);
  const [totalRows, setTotalRows] = useState<number>(1);
  const [lastPage, setLastPage] = useState<number>(1);

  const { register, handleSubmit } = useForm<FilterReservation>({
    mode: "onSubmit",
  });

  const fetchAudits = async () => {
    const response = await readAudits();
    console.log("response");
    console.log(response);
    setAudits(response.content);
    setTotalRows(response.pagination.totalRows);
    setLastPage(response.pagination.lastPage);
  };

  useEffect(() => {
    fetchAudits();
  }, []);

  function paginationInformation(): string {
    const firstReserwation = (paginationPage - 1) * paginationRows + 1;

    const lastReservation =
      firstReserwation > paginationRows
        ? totalRows
        : totalRows < paginationRows
          ? totalRows
          : paginationRows;

    return (
      firstReserwation +
      " do " +
      lastReservation +
      " z " +
      totalRows +
      " zdarzeń  "
    );
  }

  return {
    audits,
    register,
    paginationInformation,
    setPaginationRows,
    setPaginationPage,
    lastPage,
    handleSubmit,
  };
};
