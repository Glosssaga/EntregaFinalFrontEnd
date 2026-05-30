import '../styles/ExpenseList.css';

/**
 * Componente para mostrar un elemento de gasto individual
 */
export function ExpenseItem({ expense, onDelete, onEdit }) {
  const handleDelete = () => {
    if (window.confirm('¿Está seguro de que desea eliminar este gasto?')) {
      onDelete(expense.id);
    }
  };

  return (
    <div className="expense-item">
      <div className="expense-header">
        <h3 className="expense-description">{expense.descripcion}</h3>
        <span className={`expense-category ${expense.categoria.toLowerCase().replace(/\s/g, '-')}`}>
          {expense.categoria}
        </span>
      </div>
      
      <div className="expense-content">
        <div className="expense-value">
          <span className="label">Valor:</span>
          <span className="value">${expense.valor.toLocaleString('es-CO')}</span>
        </div>
        
        <div className="expense-date">
          <span className="label">Fecha:</span>
          <span className="value">{new Date(expense.fecha).toLocaleDateString('es-CO')}</span>
        </div>
      </div>

      <div className="expense-actions">
        <button className="btn-edit" onClick={() => onEdit(expense)}>
          Editar
        </button>
        <button className="btn-delete" onClick={handleDelete}>
          Eliminar
        </button>
      </div>
    </div>
  );
}

/**
 * Componente para listar todos los gastos
 */
export function ExpenseList({ expenses, onDelete, onEdit, loading = false }) {
  if (loading) {
    return <div className="expense-list loading">Cargando gastos...</div>;
  }

  if (!expenses || expenses.length === 0) {
    return (
      <div className="expense-list empty">
        <p>No hay gastos registrados</p>
      </div>
    );
  }

  // Calcular totales
  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.valor, 0);
  const avgExpense = Math.round(totalExpenses / expenses.length);

  return (
    <div className="expense-list-container">
      <div className="expense-stats">
        <div className="stat-card">
          <h4>Total de Gastos</h4>
          <p className="stat-value">${totalExpenses.toLocaleString('es-CO')}</p>
        </div>
        <div className="stat-card">
          <h4>Promedio</h4>
          <p className="stat-value">${avgExpense.toLocaleString('es-CO')}</p>
        </div>
        <div className="stat-card">
          <h4>Cantidad</h4>
          <p className="stat-value">{expenses.length}</p>
        </div>
      </div>

      <div className="expense-list">
        {expenses.map(expense => (
          <ExpenseItem
            key={expense.id}
            expense={expense}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        ))}
      </div>
    </div>
  );
}

export default {
  ExpenseItem,
  ExpenseList
};
