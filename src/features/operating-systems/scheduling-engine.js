/**
 * One CPU; integer arrival/burst times; no I/O or context-switch cost.
 * Ties: arrival time, then input row order. Lower number means higher priority.
 * RR arrivals at a quantum boundary enter before the preempted process.
 */
export function simulateSchedule(input, algorithm, quantum = 2) {
  if (!['fcfs', 'sjf', 'srtf', 'rr', 'priority'].includes(algorithm))
    throw Error('Неизвестный алгоритм');
  if (!Number.isInteger(quantum) || quantum < 1 || quantum > 6)
    throw Error('Квант: целое число от 1 до 6');
  if (!input.length || input.length > 5) throw Error('Нужно от 1 до 5 процессов');
  const jobs = input.map((p, index) => {
    if (
      !Number.isInteger(p.arrival) ||
      p.arrival < 0 ||
      p.arrival > 15 ||
      !Number.isInteger(p.burst) ||
      p.burst < 1 ||
      p.burst > 15 ||
      !Number.isInteger(p.priority) ||
      p.priority < 1 ||
      p.priority > 5
    )
      throw Error('Проверь целые значения: поступление 0–15, длительность 1–15, приоритет 1–5.');
    return { ...p, index, remaining: p.burst, first: null, finish: null };
  });
  const segments = [];
  const append = (id, start, end) => {
    const last = segments.at(-1);
    if (last && last.id === id && last.end === start) last.end = end;
    else segments.push({ id, start, end });
  };
  let time = 0,
    done = 0;
  const run = (job, duration) => {
    if (job.first === null) job.first = time;
    append(job.id, time, time + duration);
    time += duration;
    job.remaining -= duration;
    if (job.remaining === 0) {
      job.finish = time;
      done++;
    }
  };
  if (algorithm === 'rr') {
    const pending = [...jobs].sort((a, b) => a.arrival - b.arrival || a.index - b.index),
      queue = [];
    const enqueue = () => {
      while (pending.length && pending[0].arrival <= time) queue.push(pending.shift());
    };
    while (done < jobs.length) {
      enqueue();
      if (!queue.length) {
        const next = pending[0].arrival;
        append(null, time, next);
        time = next;
        enqueue();
      }
      const job = queue.shift();
      run(job, Math.min(quantum, job.remaining));
      // Arrivals during the quantum enter before the preempted process.
      enqueue();
      if (job.remaining) queue.push(job);
    }
  } else {
    while (done < jobs.length) {
      const ready = jobs.filter((p) => p.remaining && p.arrival <= time);
      if (!ready.length) {
        const next = Math.min(...jobs.filter((p) => p.remaining).map((p) => p.arrival));
        append(null, time, next);
        time = next;
        continue;
      }
      ready.sort((a, b) => {
        const key =
          algorithm === 'sjf'
            ? a.burst - b.burst
            : algorithm === 'srtf'
              ? a.remaining - b.remaining
              : algorithm === 'priority'
                ? a.priority - b.priority
                : 0;
        return key || a.arrival - b.arrival || a.index - b.index;
      });
      run(ready[0], algorithm === 'srtf' ? 1 : ready[0].remaining);
    }
  }
  const results = jobs.map((p) => ({
    id: p.id,
    arrival: p.arrival,
    burst: p.burst,
    first: p.first,
    finish: p.finish,
    turnaround: p.finish - p.arrival,
    waiting: p.finish - p.arrival - p.burst,
    response: p.first - p.arrival,
  }));
  const average = (field) => results.reduce((n, p) => n + p[field], 0) / results.length;
  return {
    segments,
    results,
    total: time,
    averageWaiting: average('waiting'),
    averageTurnaround: average('turnaround'),
    averageResponse: average('response'),
  };
}
