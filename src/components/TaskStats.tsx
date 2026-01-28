import type { FC } from "react";
import s from './TaskStats.module.css'

interface TaskStatsProps {
  data: {
    total: number;
    important: number;
  };
}

export const TaskStats: FC<TaskStatsProps> = ({
  data,
}) => {
  return (
    <div className={s.stats}>
        <span>Всего задач: {data.total}</span>
        <span>🔥 Важных: {data.important}</span>
    </div>
  )
}