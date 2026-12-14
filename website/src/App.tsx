import "./App.scss";
import { Routes, Route, Navigate } from "react-router-dom";
import { Home } from "./pages/main/Home";
import { AboutUs } from "./pages/main/AboutUs";
import { PriceList } from "./pages/main/PriceList";
import { Photos } from "./pages/main/Photos";
import { Contact } from "./pages/main/Contact";
import GlobalConfig from "./configs/GlobalConfig";
import PageNotFound from "./pages/main/PageNotFound";
import { Paths } from "./features/app/constants/Paths";
import { Login } from "./pages/Login";
import { ChangePassword } from "./pages/ChangePassword";
import { ForgotPassword } from "./pages/ForgotPassword";
import { ScheduleView } from "./features/adminPanel/views/ScheduleView";
import { CalendarTable } from "./features/adminPanel/components/Schedule/CalendarTable/CalendarTable";
import { AppointmentTable } from "./features/adminPanel/components/Schedule/AppointmentTable/AppointmentTable";
import { ReservationTable } from "./features/adminPanel/components/Schedule/ReservationsTable/ReservationTable";
import { CompanyStuffView } from "./features/adminPanel/views/CompanyStuffView";
import { UserManagement } from "./features/adminPanel/components/CompanyStuff/UserManagement/UserManagement";
import { UserCreateEditForm } from "./features/adminPanel/components/CompanyStuff/UserCreateEditForm/UserCreateEditForm";
import { AuthGuard } from "./features/app/guards/AuthGuard";
import { OptionView } from "./features/adminPanel/views/OptionView";
import { Option1 } from "./features/adminPanel/components/PanelOptions/Option1";
import { Option2 } from "./features/adminPanel/components/PanelOptions/Option2";
import { Option3 } from "./features/adminPanel/components/PanelOptions/Option3";
import { DashboardView } from "./features/adminPanel/views/DashboardView";
import { CalendarAddReservationView } from "./features/adminPanel/views/CalendarAddReservationView";
import { SummaryReservationView } from "./features/adminPanel/views/SummaryReservationView";
import { VerificationReservationView } from "./features/adminPanel/views/ReservationVerification";
import { useEnvironmentStore } from "./features/environment/environmentStore";
import { Schedule } from "./pages/Schedule";
import { ScheduleFormReservation } from "./pages/ScheduleFormReservation";
import { ScheduleFormSummary } from "./pages/ScheduleFormSummary";
import { ScheduleFormVeryfication } from "./pages/ScheduleFormVeryfication";
import { WinterTripToItaly2025 } from "./pages/offers/WinterTripToItaly2025";
import { OneDayTrips } from "./pages/offers/OneDayTrips";
import { SkiWeekendPoland } from "./pages/offers/SkiWeekendPoland";
import { LoadingPage } from "./pages/main/LoadingPage";
import { Statute } from "./pages/main/Statute";
import { MainOffert } from "./pages/offers/MainOffert";
import { SkiingInAustria2027 } from "./pages/offers/SkiingInAustria2027";
import { SkiingInAustria2027_2 } from "./pages/offers/SkiingInAustria2027_2";
import { WinterTripToItaly2027 } from "./pages/offers/WinterTripToItaly2027";

function App() {
  const isLoaded = useEnvironmentStore((state) => state.isLoaded);

  if (!isLoaded) {
    return <LoadingPage />;
  }

  return (
    <GlobalConfig>
      <Routes>
        <Route index element={<Home />} />
        <Route path={Paths.ABOUT_US.absolute} element={<AboutUs />} />
        <Route path={Paths.OFFER.INDEX.absolute} element={<MainOffert />} />
        <Route
          path={Paths.OFFER.SKIING_IN_AUSTRIA_KAUNERTAL_PITZTAL.absolute}
          element={<SkiingInAustria2027 />}
        />
        <Route
          path={Paths.OFFER.SKIING_IN_AUSTRIA_BAD_KLEINKIRCHHEIM.absolute}
          element={<SkiingInAustria2027_2 />}
        />

        <Route
          path={Paths.OFFER.TRIP_ITALY.absolute}
          element={<WinterTripToItaly2025 />}
        />
        <Route
          path={Paths.OFFER.TRIP_ITALY_2027.absolute}
          element={<WinterTripToItaly2027 />}
        />

        <Route
          path={Paths.OFFER.TRIP_POLAND_MOUNTAINS.absolute}
          element={<SkiWeekendPoland />}
        />
        <Route
          path={Paths.OFFER.ONEDAY_TRIPS.absolute}
          element={<OneDayTrips />}
        />
        <Route path={Paths.PRICE_LIST.absolute} element={<PriceList />} />
        <Route path={Paths.SCHEDULE.INDEX.absolute} element={<Schedule />} />
        <Route
          path={Paths.SCHEDULE.CALENDAR_ADD_RESERVATION.routerConfig}
          element={<ScheduleFormReservation />}
        />
        <Route
          path={Paths.SCHEDULE.RESERVATION_SUMMARY.routerConfig}
          element={<ScheduleFormSummary />}
        />
        <Route
          path={Paths.SCHEDULE.RESERVATION_VERIFICATION.routerConfig}
          element={<ScheduleFormVeryfication />}
        />
        <Route path={Paths.GALLERY.absolute} element={<Photos />} />
        <Route path={Paths.CONTACT.absolute} element={<Contact />} />
        <Route path={Paths.STATUTE.absolute} element={<Statute />} />

        <Route path={Paths.ADMIN.LOGIN.absolute} element={<Login />} />
        <Route
          path={Paths.ADMIN.CHANGE_PASSWORD.absolute}
          element={<ChangePassword />}
        />
        <Route
          path={Paths.ADMIN.FORGOT_PASSWORD.absolute}
          element={<ForgotPassword />}
        />
        <Route path={Paths.ADMIN.INDEX.routerConfig} element={<AuthGuard />}>
          <Route index element={<DashboardView />} />
          <Route path={Paths.ADMIN.SCHEDULE.INDEX.routerConfig}>
            <Route
              index
              element={
                <Navigate
                  to={Paths.ADMIN.SCHEDULE.CALENDAR.routerConfig}
                  replace
                />
              }
            />

            <Route element={<ScheduleView />}>
              <Route
                path={Paths.ADMIN.SCHEDULE.CALENDAR.routerConfig}
                element={
                  <CalendarTable
                    getReservationLink={
                      Paths.ADMIN.CALENDAR_ADD_RESERVATION.absolute
                    }
                  />
                }
              />
              <Route
                path={Paths.ADMIN.SCHEDULE.RESERVATION.routerConfig}
                element={<ReservationTable />}
              />
              <Route
                path={Paths.ADMIN.SCHEDULE.TIMETABLE.routerConfig}
                element={<AppointmentTable />}
              />
            </Route>
          </Route>

          <Route
            path={Paths.ADMIN.CALENDAR_ADD_RESERVATION.routerConfig}
            element={<CalendarAddReservationView />}
          />
          <Route
            path={Paths.ADMIN.RESERVATION_SUMMARY.routerConfig}
            element={<SummaryReservationView />}
          />
          <Route
            path={Paths.ADMIN.RESERVATION_VERIFICATION.routerConfig}
            element={<VerificationReservationView />}
          />

          <Route path={Paths.ADMIN.STAFF.INDEX.routerConfig}>
            <Route
              index
              element={
                <CompanyStuffView>
                  <UserManagement />
                </CompanyStuffView>
              }
            />
            <Route
              path={Paths.ADMIN.STAFF.CREATE.routerConfig}
              element={
                <CompanyStuffView>
                  <UserCreateEditForm />
                </CompanyStuffView>
              }
            />
            <Route
              path={Paths.ADMIN.STAFF.EDIT.routerConfig}
              element={
                <CompanyStuffView>
                  <UserCreateEditForm />
                </CompanyStuffView>
              }
            />
          </Route>
          <Route path={Paths.ADMIN.OPTION.INDEX.routerConfig}>
            <Route
              index
              element={
                <Navigate
                  to={Paths.ADMIN.OPTION.OPTION_ONE.routerConfig}
                  replace
                />
              }
            />
            <Route
              path={Paths.ADMIN.OPTION.OPTION_ONE.routerConfig}
              element={
                <OptionView>
                  <Option1 />
                </OptionView>
              }
            />
            <Route
              path={Paths.ADMIN.OPTION.OPTION_TWO.routerConfig}
              element={
                <OptionView>
                  <Option2 />
                </OptionView>
              }
            />
            <Route
              path={Paths.ADMIN.OPTION.OPTION_THREE.routerConfig}
              element={
                <OptionView>
                  <Option3 />
                </OptionView>
              }
            />
          </Route>
        </Route>

        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </GlobalConfig>
  );
}

export default App;
