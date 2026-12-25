import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import axios, { AxiosError } from 'axios';

export interface Note {
    id: string;
    title: string;
    content: string;
    category: string;
    created: string;
    updated: string;
}

export interface NotesState {
  notes: Note[];
  folders: string[];
  loading: boolean;
  error: string | null;
  lastErrorType: 'network' | 'server' | 'unknown' | null;
}

// Create an axios instance pointed to your local API
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080',
  timeout: 10000,
});

// Helper function to determine error type and message
const getErrorInfo = (error: AxiosError<{ message?: string }>) => {
    if (!error.response) {
        // Network error
        return {
            type: 'network' as const,
            message: 'Unable to connect to the server. Please check your internet connection.',
        };
    }

    const status = error.response.status;
    if (status >= 500) {
        return {
            type: 'server' as const,
            message: 'Server is experiencing issues. Please try again later.',
        };
    } else if (status === 404) {
        return {
            type: 'server' as const,
            message: 'The requested resource was not found.',
        };
    } else if (status >= 400) {
        return {
            type: 'server' as const,
            message: error.response.data?.message || 'Something went wrong. Please try again.',
        };
    }

    return {
        type: 'unknown' as const,
        message: 'An unexpected error occurred. Please try again.',
    };
};


const getFallbackNotes = (): Note[] => [{
    "id": "1",
    "title": "Service Temporarily Unavailable",
    "content": `# We're Working on It! 🔧

We're currently experiencing some technical difficulties with our notes service. 

## What's happening?
- The notes API is temporarily unavailable
- We're working to resolve this issue as quickly as possible

## What can you do?
- Try refreshing the page in a few minutes
- Check your internet connection
- Contact support if the issue persists

Thank you for your patience! 🙏`,
    "category": "system",
    "created": new Date().toISOString(),
    "updated": new Date().toISOString()
}];


// Async thunk for fetching notes from your API
export const fetchNotes = createAsyncThunk<Note[], void, { rejectValue: { message: string; type: 'network' | 'server' | 'unknown' } }>(
    'notes/fetchNotes',
    async (_, { rejectWithValue }) => {
      try {
          const { data } = await api.get<{ data?: Note[] }>('/api/v1/notes');
          if (!Array.isArray(data?.data)) {
              return rejectWithValue({
                  message: 'The server sent an unexpected answer.',
                  type: 'server'
              });
          }
          return data.data;
      } catch (err) {
          const error = err as AxiosError<{ message?: string }>;
          const errorInfo = getErrorInfo(error);

          return rejectWithValue({
              message: errorInfo.message,
              type: errorInfo.type
          });
      }
    }
);

const initialState: NotesState = {
    notes: [],
    folders: [],
    loading: false,
    error: null,
    lastErrorType: null,
};

const notesSlice = createSlice({
  name: 'notes',
  initialState,
    reducers: {
        clearError: (state) => {
            state.error = null;
            state.lastErrorType = null;
        },
        setError: (state, action: PayloadAction<{ message: string; type: 'network' | 'server' | 'unknown' }>) => {
            state.error = action.payload.message;
            state.lastErrorType = action.payload.type;
        },
    },
    extraReducers: (builder) => {
    builder
        .addCase(fetchNotes.pending, (state) => {
          state.loading = true;
          state.error = null;
        })
        .addCase(fetchNotes.fulfilled, (state, action: PayloadAction<Note[]>) => {
          state.loading = false;
          state.notes = action.payload;
        })
        .addCase(fetchNotes.rejected, (state, action) => {
          state.loading = false;
            if (action.payload) {
            //     state.error = action.payload.message;
                state.lastErrorType = action.payload.type;
            } else {
            //     state.error = 'An unexpected error occurred while fetching notes';
                state.lastErrorType = 'unknown';
            }

            state.notes = getFallbackNotes();
        });
  },
});

export const { clearError } = notesSlice.actions;
export default notesSlice.reducer;
