import React, { useState } from 'react';

export default function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');

  const addTodo = () => {
    if (input !== '') {
      setTodos([...todos, { id: Date.now(), text: input, completed: false }]);
      setInput('');
    }
  };

  const toggleComplete = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const startEdit = (id, text) => {
    setEditingId(id);
    setEditText(text);
  };

  const saveEdit = (id) => {
    if (editText.trim()) {
      setTodos(todos.map(todo => 
        todo.id === id ? { ...todo, text: editText } : todo
      ));
      setEditingId(null);
    }
  };

  return (
    <div style={{ 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '50px 20px',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{
        maxWidth: '650px',
        margin: '0 auto',
        backgroundColor: 'white',
        borderRadius: '20px',
        padding: '40px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
      }}>
        <h1 style={{ 
          textAlign: 'center', 
          color: '#667eea',
          fontSize: '42px',
          marginBottom: '30px',
          fontWeight: 'bold'
        }}>
          📝 My Todo List
        </h1>
        
        <div style={{ marginBottom: '30px', display: 'flex', gap: '10px' }}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addTodo()}
            placeholder="Add a new task..."
            style={{
              flex: 1,
              padding: '15px 20px',
              fontSize: '16px',
              border: '2px solid #e5e5e5',
              borderRadius: '12px',
              outline: 'none'
            }}
          />
          <button
            onClick={addTodo}
            style={{
              padding: '15px 35px',
              fontSize: '16px',
              fontWeight: 'bold',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '12px',
              cursor: 'pointer'
            }}
          >
            Add
          </button>
        </div>

        <div>
          {todos.length === 0 ? (
            <p style={{ textAlign: 'center', color: '#999', padding: '80px 20px', fontSize: '18px' }}>
              No tasks yet. Add one above!
            </p>
          ) : (
            todos
              .sort((a, b) => a.completed - b.completed)
              .map(todo => (
              <div
                key={todo.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '18px',
                  marginBottom: '12px',
                  backgroundColor: todo.completed ? '#f5f5f5' : '#fafafa',
                  borderRadius: '12px',
                  border: '2px solid #f0f0f0'
                }}
              >
                {editingId === todo.id ? (
                  <>
                    <input
                      type="text"
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && saveEdit(todo.id)}
                      style={{
                        flex: 1,
                        padding: '12px 15px',
                        fontSize: '16px',
                        border: '2px solid #667eea',
                        borderRadius: '8px',
                        marginRight: '10px',
                        outline: 'none'
                      }}
                      autoFocus
                    />
                    <button
                      onClick={() => saveEdit(todo.id)}
                      style={{
                        padding: '10px 20px',
                        marginRight: '8px',
                        backgroundColor: '#4CAF50',
                        color: 'white',
                        border: 'none',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontWeight: 'bold',
                        fontSize: '14px'
                      }}
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditingId(null)}
                      style={{
                        padding: '10px 20px',
                        backgroundColor: '#999',
                        color: 'white',
                        border: 'none',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontWeight: 'bold',
                        fontSize: '14px'
                      }}
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <span
                      style={{
                        flex: 1,
                        fontSize: '16px',
                        textDecoration: todo.completed ? 'line-through' : 'none',
                        color: todo.completed ? '#aaa' : '#333',
                        fontWeight: '500'
                      }}
                    >
                      {todo.text}
                    </span>
                    <button
                      onClick={() => toggleComplete(todo.id)}
                      style={{
                        padding: '10px 18px',
                        marginRight: '8px',
                        backgroundColor: todo.completed ? '#4CAF50' : '#e8e8e8',
                        color: todo.completed ? 'white' : '#666',
                        border: 'none',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontWeight: 'bold',
                        fontSize: '14px'
                      }}
                    >
                      {todo.completed ? '✓' : 'OK'}
                    </button>
                    <button
                      onClick={() => startEdit(todo.id, todo.text)}
                      style={{
                        padding: '10px 18px',
                        marginRight: '8px',
                        backgroundColor: '#2196F3',
                        color: 'white',
                        border: 'none',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontWeight: 'bold',
                        fontSize: '14px'
                      }}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteTodo(todo.id)}
                      style={{
                        padding: '10px 18px',
                        backgroundColor: '#ff5252',
                        color: 'white',
                        border: 'none',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontWeight: 'bold',
                        fontSize: '14px'
                      }}
                    >
                      Delete
                    </button>
                  </>
                )}
              </div>
            ))
          )}
        </div>

        <div style={{
          borderTop: '2px solid #f0f0f0',
          marginTop: '30px',
          paddingTop: '25px',
          display: 'flex',
          justifyContent: 'space-around',
          textAlign: 'center'
        }}>
          <div>
            <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#667eea', margin: '0 0 8px 0' }}>
              {todos.length}
            </p>
            <p style={{ fontSize: '14px', color: '#999', margin: 0 }}>Total</p>
          </div>
          <div>
            <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#4CAF50', margin: '0 0 8px 0' }}>
              {todos.filter(t => t.completed).length}
            </p>
            <p style={{ fontSize: '14px', color: '#999', margin: 0 }}>Completed</p>
          </div>
          <div>
            <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#ff5252', margin: '0 0 8px 0' }}>
              {todos.filter(t => !t.completed).length}
            </p>
            <p style={{ fontSize: '14px', color: '#999', margin: 0 }}>Remaining</p>
          </div>
        </div>
      </div>
    </div>
  );
}