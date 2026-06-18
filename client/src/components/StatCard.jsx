import { motion } from "framer-motion";

export function StatCard({ title, value }) {
  return (
    <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }} className="card stat-card">
      <p className="small">{title}</p>
      <h3>{value}</h3>
    </motion.div>
  );
}
