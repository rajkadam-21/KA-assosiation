const cron = require("node-cron");
const dayjs = require("dayjs");

const Party = require("../model/Party.model");
const { GRACE_DAYS, PENALTY_PERCENT } = require("../config/penalty.config");

const runPenaltyJob = () => {
    // Run daily at 1 AM
    cron.schedule("0 1 * * *", async () => {
        const today = dayjs();
        const currentMonth = today.format("YYYY-MM");
        const parties = await Party.find()
            .populate({
                path: "groupId",
                match: { status: "ACTIVE" },
            });


        for (const party of parties) {
            if (party.lastDueAppliedMonth === currentMonth) continue;

            const dueDate = dayjs(party.updatedAt).add(GRACE_DAYS, "day");

            if (today.isAfter(dueDate)) {
                const penalty =
                    (party.dueAmount * PENALTY_PERCENT) / 100;

                party.penaltyAmount += penalty;
                party.lastDueAppliedMonth = currentMonth;

                await party.save();
            }
        }

        console.log("Penalty job executed");
    });
};

module.exports = runPenaltyJob;
