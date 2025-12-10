import { Car, Menu, X } from "lucide-react";
import { LocationButton } from "./LocationButton";
import { AllParkingToggle } from "./AllParkingToggle";
import { PreferencesPanel } from "./PreferencesPanel";
import { ResultsList } from "./ResultsList";
import type { ParkingResult } from "../../types/parking";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "../ui/card";

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  gettingLocation: boolean;
  weightDistance: number;
  weightLugares: number;
  weightGarage: number;
  maxRadius: number;
  results: ParkingResult[];
  totalCandidates: number;
  loading: boolean;
  error: string | null;
  userLocation: [number, number] | null;
  showAllParking: boolean;
  loadingAllParking: boolean;
  onGetLocation: () => void;
  onWeightDistanceChange: (value: number) => void;
  onWeightLugaresChange: (value: number) => void;
  onWeightGarageChange: (value: number) => void;
  onMaxRadiusChange: (value: number) => void;
  onResultClick: (lat: number, lon: number) => void;
  onToggleAllParking: () => void;
}

export function Sidebar({
  isOpen,
  onToggle,
  gettingLocation,
  weightDistance,
  weightLugares,
  weightGarage,
  maxRadius,
  results,
  totalCandidates,
  loading,
  error,
  userLocation,
  showAllParking,
  loadingAllParking,
  onGetLocation,
  onWeightDistanceChange,
  onWeightLugaresChange,
  onWeightGarageChange,
  onMaxRadiusChange,
  onResultClick,
  onToggleAllParking,
}: SidebarProps) {
  return (
    <>
      {/* Botón para abrir sidebar en móvil (cuando está cerrado) */}
      {!isOpen && (
        <div className="md:hidden fixed top-3 left-3 z-[9999] pointer-events-auto">
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onToggle();
            }}
            onTouchStart={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
            onMouseDown={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
            className="w-11 h-11 bg-card border border-border rounded-lg shadow-xl flex items-center justify-center hover:bg-accent active:bg-accent/80 transition-colors"
            aria-label="Abrir menú"
            type="button"
            style={{ touchAction: 'manipulation' }}
          >
            <Menu className="w-5 h-5 pointer-events-none" />
          </button>
        </div>
      )}

      {/* Sidebar */}
      <Card
        className={`
          fixed md:relative
          top-0 left-0
          h-screen
          flex flex-col
          border-r rounded-none
          bg-card
          z-[9999]
          transition-all duration-300 ease-in-out
          ${
            isOpen
              ? "w-80 translate-x-0"
              : "w-0 -translate-x-full md:w-80 md:translate-x-0"
          }
          overflow-hidden
        `}
      >
        {/* Header con botón de cerrar en móvil */}
        <CardHeader className="border-b border-border flex-shrink-0">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center shrink-0">
                <Car className="w-5 h-5 text-primary-foreground" />
              </div>
              <div className="min-w-0">
                <CardTitle className="text-base">Estacionamientos</CardTitle>
                <CardDescription className="text-xs">
                  Corrientes, Argentina
                </CardDescription>
              </div>
            </div>
            {/* Botón cerrar solo en móvil */}
            <button
              onClick={onToggle}
              className="md:hidden w-8 h-8 flex items-center justify-center rounded-md hover:bg-accent transition-colors shrink-0"
              aria-label="Cerrar menú"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </CardHeader>

        {/* Contenido del sidebar */}
        <CardContent className="p-0 flex flex-col flex-1 overflow-y-auto">
          {/* Ubicación */}
          <LocationButton
            gettingLocation={gettingLocation}
            onGetLocation={onGetLocation}
          />

          {/* Toggle para ver todos los estacionamientos */}
          <AllParkingToggle
            showAllParking={showAllParking}
            loading={loadingAllParking}
            onToggle={onToggleAllParking}
          />

          {/* Preferencias */}
          <PreferencesPanel
            weightDistance={weightDistance}
            weightLugares={weightLugares}
            weightGarage={weightGarage}
            maxRadius={maxRadius}
            onWeightDistanceChange={onWeightDistanceChange}
            onWeightLugaresChange={onWeightLugaresChange}
            onWeightGarageChange={onWeightGarageChange}
            onMaxRadiusChange={onMaxRadiusChange}
          />

          {/* Resultados */}
          <ResultsList
            results={results}
            totalCandidates={totalCandidates}
            loading={loading}
            error={error}
            userLocation={userLocation}
            onResultClick={onResultClick}
          />
        </CardContent>
      </Card>

      {/* Overlay para cerrar sidebar en móvil */}
      {isOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/50 z-[9998]"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onToggle();
          }}
          aria-hidden="true"
        />
      )}
    </>
  );
}
