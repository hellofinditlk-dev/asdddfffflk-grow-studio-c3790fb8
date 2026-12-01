export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      ai_visibility_leads: {
        Row: {
          company: string
          created_at: string
          email: string
          id: string
          industry: string | null
          name: string
          phone: string
          result: Json | null
          source_page: string | null
          utm_source: string | null
          website: string
        }
        Insert: {
          company: string
          created_at?: string
          email: string
          id?: string
          industry?: string | null
          name: string
          phone: string
          result?: Json | null
          source_page?: string | null
          utm_source?: string | null
          website: string
        }
        Update: {
          company?: string
          created_at?: string
          email?: string
          id?: string
          industry?: string | null
          name?: string
          phone?: string
          result?: Json | null
          source_page?: string | null
          utm_source?: string | null
          website?: string
        }
        Relationships: []
      }
      call_clicks: {
        Row: {
          created_at: string
          id: string
          phone: string
          referrer: string | null
          source_path: string | null
          user_agent: string | null
        }
        Insert: {
          created_at?: string
          id?: string
          phone: string
          referrer?: string | null
          source_path?: string | null
          user_agent?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          phone?: string
          referrer?: string | null
          source_path?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      contact_followups: {
        Row: {
          contacted_by: string
          id: string
          record_id: string
          record_kind: string
          status: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          contacted_by: string
          id?: string
          record_id: string
          record_kind: string
          status?: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          contacted_by?: string
          id?: string
          record_id?: string
          record_kind?: string
          status?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      cta_clicks: {
        Row: {
          created_at: string
          cta_label: string | null
          cta_type: string
          href: string | null
          id: string
          placement: string | null
          referrer: string | null
          source_path: string | null
          user_agent: string | null
        }
        Insert: {
          created_at?: string
          cta_label?: string | null
          cta_type: string
          href?: string | null
          id?: string
          placement?: string | null
          referrer?: string | null
          source_path?: string | null
          user_agent?: string | null
        }
        Update: {
          created_at?: string
          cta_label?: string | null
          cta_type?: string
          href?: string | null
          id?: string
          placement?: string | null
          referrer?: string | null
          source_path?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      inquiries: {
        Row: {
          created_at: string
          email: string | null
          extra: Json | null
          id: string
          message: string | null
          name: string
          phone: string
          service: string | null
          source_path: string | null
        }
        Insert: {
          created_at?: string
          email?: string | null
          extra?: Json | null
          id?: string
          message?: string | null
          name: string
          phone: string
          service?: string | null
          source_path?: string | null
        }
        Update: {
          created_at?: string
          email?: string | null
          extra?: Json | null
          id?: string
          message?: string | null
          name?: string
          phone?: string
          service?: string | null
          source_path?: string | null
        }
        Relationships: []
      }
      job_applications: {
        Row: {
          created_at: string
          email: string | null
          experience: string | null
          id: string
          message: string | null
          name: string
          phone: string
          portfolio_link: string | null
          position_slug: string | null
          position_title: string
          referrer: string | null
          source_path: string | null
        }
        Insert: {
          created_at?: string
          email?: string | null
          experience?: string | null
          id?: string
          message?: string | null
          name: string
          phone: string
          portfolio_link?: string | null
          position_slug?: string | null
          position_title: string
          referrer?: string | null
          source_path?: string | null
        }
        Update: {
          created_at?: string
          email?: string | null
          experience?: string | null
          id?: string
          message?: string | null
          name?: string
          phone?: string
          portfolio_link?: string | null
          position_slug?: string | null
          position_title?: string
          referrer?: string | null
          source_path?: string | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      admin_exists: { Args: never; Returns: boolean }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user"],
    },
  },
} as const
