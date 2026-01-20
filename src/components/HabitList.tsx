import { Box, Paper, Button, LinearProgress } from "@mui/material";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import useHabitStore from "../store/store";

const HabitList = () => {
  const { habits, removeHabit, toggleHabit } = useHabitStore();

  const today = new Date().toISOString().split("T")[0];

  console.log("Habits:", habits);
  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 4 }}>
      {habits.map((habit) => (
        <Paper key={habit.id} elevation={2} sx={{ p: 2 }}>
          <Grid container alignItems="center">
            <Grid>
              <Typography variant="h6">{habit.name}</Typography>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ marginY: 2 }}
              >
                {habit.frequency}
              </Typography>
              <Grid>
                <Box
                  sx={{ display: "flex", justifyContent: "flex-end", gap: 1 }}
                >
                  <Button
                    variant="outlined"
                    color={
                      habit.completedDates.includes(today)
                        ? "success"
                        : "primary"
                    }
                    onClick={() => toggleHabit(habit.id, today)}
                  >
                    {habit.completedDates.includes(today)
                      ? "Completed"
                      : "Mark Completed"}
                  </Button>
                  <Button
                    variant="outlined"
                    color="error"
                    onClick={() => removeHabit(habit.id)}
                  >
                    Remove
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </Grid>
          <Box sx={{ mt: 2 }}>
            <Typography>Current Streak:{} </Typography>
            <LinearProgress />
          </Box>
        </Paper>
      ))}
    </Box>
  );
};

export default HabitList;
