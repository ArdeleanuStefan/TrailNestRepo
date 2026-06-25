package com.trailnest.service;

import com.trailnest.entity.*;
import com.trailnest.exception.BusinessValidationException;
import com.trailnest.exception.ResourceNotFoundException;
import com.trailnest.repository.BookingRepository;
import com.trailnest.repository.GlampingRepository;
import com.trailnest.repository.UserRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class BookingServiceTest {

    @Mock
    private BookingRepository bookingRepository;
    @Mock
    private UserRepository userRepository;
    @Mock
    private GlampingRepository glampingRepository;
    @Mock
    private PaginationHelper paginationHelper;

    @InjectMocks
    private BookingService bookingService;

    @Test
    void create_calculatesTotalPrice() {
        User user = new User();
        user.setId(1L);
        Glamping glamping = new Glamping();
        glamping.setId(1L);
        glamping.setCapacity(4);
        glamping.setPricePerNight(new BigDecimal("100.00"));

        Booking booking = new Booking();
        booking.setCheckIn(LocalDate.now().plusDays(1));
        booking.setCheckOut(LocalDate.now().plusDays(4));
        booking.setGuests(2);

        when(userRepository.findById(1L)).thenReturn(Optional.of(user));
        when(glampingRepository.findById(1L)).thenReturn(Optional.of(glamping));
        when(bookingRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        Booking result = bookingService.create(booking, 1L, 1L);

        assertEquals(new BigDecimal("300.00"), result.getTotalPrice());
        assertEquals(BookingStatus.PENDING, result.getStatus());
    }

    @Test
    void create_rejectsTooManyGuests() {
        User user = new User();
        Glamping glamping = new Glamping();
        glamping.setCapacity(2);

        Booking booking = new Booking();
        booking.setCheckIn(LocalDate.now().plusDays(1));
        booking.setCheckOut(LocalDate.now().plusDays(3));
        booking.setGuests(5);

        when(userRepository.findById(1L)).thenReturn(Optional.of(user));
        when(glampingRepository.findById(1L)).thenReturn(Optional.of(glamping));

        assertThrows(BusinessValidationException.class,
                () -> bookingService.create(booking, 1L, 1L));
    }

    @Test
    void findById_throwsWhenMissing() {
        when(bookingRepository.findById(1L)).thenReturn(Optional.empty());
        assertThrows(ResourceNotFoundException.class, () -> bookingService.findById(1L));
    }

    @Test
    void delete_removesBooking() {
        when(bookingRepository.existsById(1L)).thenReturn(true);
        bookingService.delete(1L);
        verify(bookingRepository).deleteById(1L);
    }

    @Test
    void update_recalculatesPrice() {
        Booking existing = new Booking();
        existing.setId(1L);
        Glamping glamping = new Glamping();
        glamping.setPricePerNight(new BigDecimal("100.00"));
        existing.setGlamping(glamping);

        Booking updated = new Booking();
        updated.setCheckIn(LocalDate.now().plusDays(1));
        updated.setCheckOut(LocalDate.now().plusDays(3));
        updated.setGuests(2);
        updated.setStatus(BookingStatus.CONFIRMED);

        when(bookingRepository.findById(1L)).thenReturn(Optional.of(existing));
        when(bookingRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        Booking result = bookingService.update(1L, updated);

        assertEquals(new BigDecimal("200.00"), result.getTotalPrice());
    }
}
