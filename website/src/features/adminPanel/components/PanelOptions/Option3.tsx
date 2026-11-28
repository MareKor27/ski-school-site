import style from "./PanelOptions.module.scss";
import tableStyle from "~/assets/styles/tableStyles.module.scss";
// import buttonStyle from "~/assets/styles/buttonsStyles.module.scss";
import useStyles from "~/hooks/useStyle";
import { useAudit } from "../../hooks/audit/useAudit";
import {
  auditActionToDescription,
  formatToAuditDate,
} from "../../utils/formatters";
import { useUsers } from "../../hooks/user/useUsers";

const S = useStyles(style);
const TS = useStyles(tableStyle);

export function Option3() {
  const headers = ["Czas", "Informacja"];

  const {
    audits,
    register,
    paginationInformation,
    setPaginationRows,
    setPaginationPage,
    lastPage,
    // handleSubmit,
  } = useAudit();
  const { users } = useUsers();

  return (
    <div>
      <div className={TS(`stuff-table`)}>
        <div className={` ${S(`table-footer`)}`}>
          <div>{paginationInformation()}</div>
          <div className={` ${S(`pagination`)}`}>
            {" Ilość wierszy:"}
            <select
              name="pagination-rows"
              onChange={(event) => {
                setPaginationRows(Number(event.target.value));
              }}
              className={S(`custom-select`)}
            >
              <option key={10} value="10">
                10
              </option>
              <option key={20} value="20">
                20
              </option>
              <option key={30} value="30">
                30
              </option>
              <option key={40} value="40">
                40
              </option>
              <option key={50} value="50">
                50
              </option>
              <option key={100} value="100">
                100
              </option>
            </select>
            <div> Strona:</div>
            <select
              name="pagination-rows"
              onChange={(event) => {
                setPaginationPage(Number(event.target.value));
              }}
              className={S(`custom-select`)}
            >
              {Array.from({ length: lastPage }, (_, i) => (
                <option key={i + 1} value={i + 1}>
                  {i + 1}
                </option>
              ))}
            </select>
            <select
              {...register("instructorId", {
                setValueAs: (value: string) =>
                  value === "" || value === "0" ? null : Number(value),
              })}
              className={S(`custom-select`)}
            >
              <option value="">Wszyscy instruktorzy</option>
              {users.map((user) => {
                return (
                  <option key={user.id} value={user.id}>
                    {user.name}
                  </option>
                );
              })}
            </select>
            <input
              type="date"
              {...register("appointmentDate", {
                setValueAs: (value: string) =>
                  value === "" || value === "0" ? null : value,
              })}
              className={S(`custom-select`)}
            />
            <button
              type="submit"
              // className={
              //   filterActive
              //     ? S(`filter-button form-filters-active`)
              //     : S(`form-filters-inactive filter-button`)
              // }

              // onClick={() => readData()}
            >
              Filtruj
            </button>
          </div>
        </div>
        <div className={`${S(`stuff-table-row`)} ${TS(`th-cell`)}`}>
          {headers.map((title) => (
            <div className={TS(`stuff-table-cell`)} key={title}>
              {title}
            </div>
          ))}
        </div>
        {audits.map((information) => {
          console.log(information);
          return (
            <div className={S(`audit-table`)} key={information.id}>
              <div className={TS(`stuff-table-cell`)}>
                {formatToAuditDate(information.createdAt)}
              </div>

              <div className={TS(`stuff-table-cell`)}>
                {auditActionToDescription(information)}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
