import { computed, effect, Plugin, signal } from "@odoo/owl";
import { browser } from "@web/core/browser/browser";
import { getHabitProgress, isDoneToday } from "../utils/habit_calculations";
import { todayISO } from "../utils/date_helpers";

const HABIT_FLOW_LOCAL_STORAGE_KEY = "habit_flow.habits";

export class HabitStorePlugin extends Plugin {
    habits = signal.Array(JSON.parse(browser.localStorage.getItem(HABIT_FLOW_LOCAL_STORAGE_KEY) || "[]"));

    editingHabitId = signal(null);
    editingHabit = computed(() => {
        const editingId = this.editingHabitId();
        return this.habits().find((habit) => habit.id === editingId);
    });

	habitsWithProgress = computed(() =>
		this.habits().map((habit) => ({
			habit,
			progress: getHabitProgress(habit, todayISO()),
		})),
	);

	todayProgress = computed(() => {
		const habits = this.habits();
		const today = todayISO();
		return {
			completed: habits.filter((habit) => isDoneToday(habit, today)).length,
			total: habits.length,
		};
	});

    setup() {
        effect(() => {
            browser.localStorage.setItem(
                HABIT_FLOW_LOCAL_STORAGE_KEY,
                JSON.stringify(this.habits())
            );
        });
    }

    setEditingHabit(habitId) {
        this.editingHabitId.set(habitId);
    }

    addHabit(values) {
        this.habits().unshift({
            id: window.crypto.randomUUID(),
            name: values.name,
            icon: values.icon,
            tags: values.tags,
            createdDate: todayISO(),
            completionDates: [],
        });
        this.setEditingHabit(null);
    }

    updateHabit(habitId, values) {
        this.replaceHabit(habitId, {
            name: values.name,
            icon: values.icon,
            tags: values.tags,
        });
        this.setEditingHabit(null);
    }

    replaceHabit(habitId, updates) {
        const index = this.habits().findIndex((habit) => habit.id === habitId);
        const currentHabit = this.habits()[index];
        this.habits().splice(index, 1, { ...currentHabit, ...updates });
    }

    toggleToday(habitId) {
        const habit = this.habits().find((habit) => habit.id === habitId);
        const today = todayISO();

        const completionDates = isDoneToday(habit, today)
            ? habit.completionDates.filter((date) => date !== today)
            : [...habit.completionDates, today];

        this.replaceHabit(habitId, { completionDates });
    }

    deleteHabit(habitId) {
        const index = this.habits().findIndex((habit) => habit.id === habitId);
        this.habits().splice(index, 1);

        if (this.editingHabitId() === habitId) {
            this.setEditingHabit(null);
        }
    }
}
