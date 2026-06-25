package com.trailnest.service;

import com.trailnest.entity.Booking;
import com.trailnest.entity.BookingStatus;
import com.trailnest.entity.Glamping;
import com.trailnest.entity.User;
import com.trailnest.exception.BusinessValidationException;
import com.trailnest.exception.ResourceNotFoundException;
import com.trailnest.repository.BookingRepository;
import com.trailnest.repository.GlampingRepository;
import com.trailnest.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.domain.Page;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.temporal.ChronoUnit;

@Service
@Transactional
public class BookingService {

    private static final Logger log = LoggerFactory.getLogger(BookingService.class);

    private final BookingRepository bookingRepository;
    private final UserRepository userRepository;
    private final GlampingRepository glampingRepository;
    private final PaginationHelper paginationHelper;

    public BookingService(BookingRepository bookingRepository,
                          UserRepository userRepository,
                          GlampingRepository glampingRepository,
                          PaginationHelper paginationHelper) {
        this.bookingRepository = bookingRepository;
        this.userRepository = userRepository;
        this.glampingRepository = glampingRepository;
        this.paginationHelper = paginationHelper;
    }

    public Page<Booking> findAll(int page, int size, String sortBy, String direction) {
        return bookingRepository.findAll(paginationHelper.createPageable(page, size, sortBy, direction));
    }

    public Booking findById(Long id) {
        return bookingRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Rezervarea cu id " + id + " nu există"));
    }

    public Booking create(Booking booking, Long userId, Long glampingId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Utilizatorul cu id " + userId + " nu există"));
        Glamping glamping = glampingRepository.findById(glampingId)
                .orElseThrow(() -> new ResourceNotFoundException("Glamping cu id " + glampingId + " nu există"));

        validateDates(booking);
        if (booking.getGuests() > glamping.getCapacity()) {
            throw new BusinessValidationException("Numărul de oaspeți depășește capacitatea");
        }

        long nights = ChronoUnit.DAYS.between(booking.getCheckIn(), booking.getCheckOut());
        if (nights <= 0) {
            throw new BusinessValidationException("Data de checkout trebuie să fie după check-in");
        }

        BigDecimal total = glamping.getPricePerNight().multiply(BigDecimal.valueOf(nights));
        booking.setTotalPrice(total);
        booking.setUser(user);
        booking.setGlamping(glamping);
        if (booking.getStatus() == null) {
            booking.setStatus(BookingStatus.PENDING);
        }

        log.info("Creată rezervare pentru glamping id={}", glampingId);
        return bookingRepository.save(booking);
    }

    public Booking update(Long id, Booking updated) {
        Booking existing = findById(id);
        validateDates(updated);
        existing.setCheckIn(updated.getCheckIn());
        existing.setCheckOut(updated.getCheckOut());
        existing.setGuests(updated.getGuests());
        existing.setStatus(updated.getStatus());

        long nights = ChronoUnit.DAYS.between(updated.getCheckIn(), updated.getCheckOut());
        BigDecimal total = existing.getGlamping().getPricePerNight().multiply(BigDecimal.valueOf(nights));
        existing.setTotalPrice(total);

        log.info("Actualizată rezervare id={}", id);
        return bookingRepository.save(existing);
    }

    public void delete(Long id) {
        if (!bookingRepository.existsById(id)) {
            throw new ResourceNotFoundException("Rezervarea cu id " + id + " nu există");
        }
        bookingRepository.deleteById(id);
        log.info("Ștearsă rezervare id={}", id);
    }

    private void validateDates(Booking booking) {
        if (booking.getCheckOut().isBefore(booking.getCheckIn())
                || booking.getCheckOut().isEqual(booking.getCheckIn())) {
            throw new BusinessValidationException("Perioada rezervării este invalidă");
        }
    }
}
