import PageHeader from "../components/dashboard/PageHeader";
import StatCard from "../components/dashboard/StatCard";
import ProgressBar from "../components/dashboard/ProgressBar";
import StatusBadge from "../components/dashboard/StatusBadge";

function DashboardWidgetsTest() {
  return (
    <div>
      <PageHeader
        title="Dashboard"
        subtitle="Your financial overview"
        breadcrumbs={[{ label: "Home", route: "/" }, { label: "Dashboard" }]}
      />

      <div className="dashboard-stat-grid">
        <StatCard
          label="Monthly Income"
          value="₹45,000"
          icon="wallet"
          tone="success"
          hint="Your total income"
        />

        <StatCard
          label="Monthly Expense"
          value="₹18,500"
          icon="chart"
          tone="error"
          hint="Your total expenses"
        />
      </div>

      <h3>Goal Progress</h3>
      <ProgressBar value={65} label="Emergency Fund" />

      <br />

      <StatusBadge value="IN_PROGRESS" />
      <StatusBadge value="COMPLETED" />
      <StatusBadge value="OVERDUE" />
    </div>
  );
}

export default DashboardWidgetsTest;
