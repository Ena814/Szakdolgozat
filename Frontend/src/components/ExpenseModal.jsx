import { Form, Modal } from "react-bootstrap";
import { createExpense, updateExpense } from "../api/expenseApi.js";
import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { useShowToast } from "../context/ToastContext.jsx";

function ExpenseModal({ show, onHide, tripId, expense, onSuccess }) {
    const CATEGORIES = ["FOOD", "ACCOMMODATION", "TICKET", "TRANSPORT", "OTHER"];
    const { showToast } = useShowToast();

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        defaultValues: {
            amount: expense?.amount,
            category: expense?.category,
            note: expense?.note,
        },
    });

    const handleAddExpense = (data) => {
        createExpense({ ...data, tripId: tripId }).then(() => {
            onHide();
            onSuccess();
            showToast("Expense successfully saved!");
        });
    };

    const handleEditExpense = (data) => {
        updateExpense({ ...data, id: expense.id, tripId: tripId }).then(() => {
            onHide();
            onSuccess();
            reset();
            showToast("Expense successfully updated!");
        });
    };

    useEffect(() => {
        if (expense) {
            reset({
                amount: expense.amount,
                category: expense.category,
                note: expense.note,
            });
        } else {
            reset({
                amount: "",
                category: "",
                note: "",
            });
        }
    }, [expense]);

    return (
        <Modal show={show} onHide={onHide}>
            <Modal.Header closeButton>
                <Modal.Title>{expense ? "Edit expense" : "Add expense"}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Form
                    onSubmit={handleSubmit(
                        expense ? handleEditExpense : handleAddExpense
                    )}
                >
                    <Form.Label htmlFor="amount">Amount</Form.Label>
                    <Form.Control
                        id="amount"
                        type="number"
                        min="0"
                        step="0.01"
                        {...register("amount", {
                            required: "Amount is required",
                            min: { value: 0.01, message: "Amount must be greater than 0" },
                        })}
                    />
                    {errors.amount && (
                        <p className="text-danger">{errors.amount.message}</p>
                    )}

                    <Form.Label htmlFor="category" className="pt-3">
                        Category
                    </Form.Label>
                    <Form.Select
                        id="category"
                        {...register("category", { required: "Category is required" })}
                    >
                        <option value="">Please select</option>
                        {CATEGORIES.map((category) => (
                            <option key={category} value={category}>
                                {category}
                            </option>
                        ))}
                    </Form.Select>
                    {errors.category && (
                        <p className="text-danger">{errors.category.message}</p>
                    )}

                    <Form.Label htmlFor="note" className="pt-3">
                        Note
                    </Form.Label>
                    <Form.Control id="note" {...register("note")} />

                    <button className="btn btn-primary mt-3 fs-6 w-100" type="submit">
                        Save
                    </button>
                </Form>
            </Modal.Body>
        </Modal>
    );
}

export default ExpenseModal;