import { useState, useEffect } from "react";
import ExpenseCard from "./expensecard";
import UserConfirmationModel from "../hooks/useConfirmmodel";
import EmptyState from "./emptystate";
import { SearchX, FilterX } from "lucide-react";
function ExpenseList({
  expenses,
  searchQuery,
  onDeleteExpense,
  onEditExpense,
  editingId,
  onUpdateExpense,
  onEditCancel,
  selectedCategory,
  setSelectedCategory,
  error,
  setSortOrderValue,
  sortOrderValue,
  isLoading,
  apiError,
  isUpdating,
  deletingExpenseId,
  defualtCategories,
}) {
  const [currentPage, setCurrentPage] = useState(1);
  const { selectedExpenseId, openModal, closeModal } = UserConfirmationModel();

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  const categories = ["All", ...defualtCategories.map((cat) => cat.name)];

 

  const perPage = 10;

  const totalPages = Math.ceil(expenses.length / perPage);

  const start = (currentPage - 1) * perPage;

  const end = start + perPage;

  const currentExpenses = expenses.slice(start, end);

  const handlePrev = () => {
    setCurrentPage((prev) => prev - 1);
  };

  const handleNext = () => {
    setCurrentPage((prev) => prev + 1);
  };
  return (
    <div>
      <div className="filter_expenses">
        {categories.map((cat) => (
          <button
            className={selectedCategory === cat ? "active-filter" : ""}
            key={cat}
            onClick={() => {
              setSelectedCategory(cat);
              setCurrentPage(1);
              setSortOrderValue("none");
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {isLoading && <div>Loading....</div>}

      {!isLoading && apiError && <p className="error">{apiError}</p>}

      {!isLoading && !apiError && expenses.length > 1 && (
        <div className="sort-container">
          <label htmlFor="sort">Sort by</label>

          <select
            id="sort"
            value={sortOrderValue}
            onChange={(e) => setSortOrderValue(e.target.value)}
          >
            <option value="none">None</option>
            <option value="highest">Highest Amount</option>
            <option value="lowest">Lowest Amount</option>
            <option value="az">Title (A-Z)</option>
            <option value="za">Title (Z-A)</option>
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
          </select>
        </div>
      )}
      {!isLoading && !apiError && expenses.length === 0 && (
        <EmptyState
          icon={searchQuery ? <SearchX size={48} /> : <FilterX size={48} />}
          title={
            searchQuery
              ? "No matching expenses found"
              : selectedCategory !== "All"
                ? "No expenses in this category"
                : "No expenses yet"
          }
          message={
            searchQuery
              ? `No results found for "${searchQuery}". Try another keyword.`
              : selectedCategory !== "All"
                ? "Choose another category or add a new expense."
                : "Start by adding your first expense."
          }
        />
      )}
      <ul>
        {currentExpenses.map((expense) => {
          return (
            <ExpenseCard
              key={expense.id}
              id={expense.id}
              title={expense.title}
              amount={expense.amount}
              category={expense.category}
              date={expense.createdAt}
              deleteExpense={onDeleteExpense}
              editExpense={onEditExpense}
              editId={editingId}
              updateExpense={onUpdateExpense}
              cancelEdit={onEditCancel}
              error={error}
              selectedExpenseId={selectedExpenseId}
              openModal={openModal}
              closeModal={closeModal}
              isUpdating={isUpdating}
              deletingExpenseId={deletingExpenseId}
            />
          );
        })}
      </ul>

      {!isLoading && !apiError && expenses.length > 0 && (
        <div className="pagination">
          <button onClick={handlePrev} disabled={currentPage === 1}>
            Prev
          </button>
          <button onClick={handleNext} disabled={currentPage === totalPages}>
            Next
          </button>
        </div>
      )}
    </div>
  );
}

export default ExpenseList;
